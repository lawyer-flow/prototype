import type { Database, Case, Client, Reminder, Phase } from '../types/records'
import { matches, sortDue, rel, today } from './format'

export function byId<T extends { id: string }>(items: T[], id: string) {
  const found = items.find((item) => item.id === id)
  if (!found) throw new Error('El registro ya no existe.')
  return found
}

export function upsert<T extends { id: string }>(items: T[], value: T) {
  return items.some((item) => item.id === value.id)
    ? items.map((item) => (item.id === value.id ? value : item))
    : [...items, value]
}
export const updatePhases = (db: Database, item: Case, phases: Phase[]) => ({
  ...db,
  cases: upsert(db.cases, { ...item, phases }),
})

export function movePhase(item: Case, id: string, delta: number) {
  const result = [...item.phases],
    i = result.findIndex((phase) => phase.id === id)
  if (i >= 0 && result[i + delta]) result.splice(i + delta, 0, ...result.splice(i, 1))
  return result
}
export const pendingFor = (db: Database, id: string) =>
  db.reminders.filter((reminder) => !reminder.done && reminder.caseId === id).sort(sortDue)
export const casesOf = (db: Database, id: string) =>
  db.cases
    .filter((matter) => matter.client === id)
    .sort((a, b) => Number(!!a.closedOn) - Number(!!b.closedOn))
export const openCount = (cases: Case[]) => cases.filter((matter) => !matter.closedOn).length

export function phaseSummary(item: Case) {
  const total = item.phases.length,
    n = item.phases.filter((phase) => phase.status === 'Hecha').length
  const doing = item.phases
    .filter((phase) => phase.status === 'En curso')
    .map((phase) => phase.name)
  let label = 'Sin iniciar'
  if (doing.length) label = doing[0] + (doing.length > 1 ? ' (+' + (doing.length - 1) + ')' : '')
  else if (n === total) label = 'Completadas'
  else if (n) label = 'Sin fase en curso'
  return { total, n, label, title: doing.join(', ') }
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((phase) => phase[0])
    .join('')
    .toUpperCase()
}
export const digits = (s: string) => s.replace(/\D/g, '')

export function matchesClient(queryText: string, client: Client) {
  return (
    matches(queryText, client.name, client.doc, client.email, client.phone) ||
    (!!digits(queryText) &&
      /^[+\d ().-]+$/.test(queryText) &&
      digits(client.phone).includes(digits(queryText)))
  )
}

export function matchesCase(queryText: string, item: Case, db: Database) {
  return matches(queryText, item.title, item.ref, item.area, byId(db.clients, item.client).name)
}

export function matchesReminder(queryText: string, reminder: Reminder, db: Database) {
  const matter = db.cases.find((item) => item.id === reminder.caseId)
  return matches(
    queryText,
    reminder.title,
    matter?.ref,
    matter?.title,
    matter && byId(db.clients, matter.client).name,
  )
}

export type Hit = { type: 'client' | 'case' | 'rem'; id: string; text: string; sub: string }

export function searchGroups(db: Database, stage: number, query: string) {
  const queryText = query.trim()
  const groups: { label: string; glyph: 'user' | 'folder' | 'calendar'; hits: Hit[] }[] = []
  if (queryText)
    groups.push({
      label: 'Clientes',
      glyph: 'user',
      hits: db.clients
        .filter((client) => matchesClient(queryText, client))
        .map((client) => ({
          type: 'client',
          id: client.id,
          text: client.name,
          sub:
            [client.phone, client.email, !client.active ? 'Inactivo' : '']
              .filter(Boolean)
              .join(' · ') || 'Sin contacto',
        })),
    })
  if (queryText && stage >= 2)
    groups.push({
      label: 'Expedientes',
      glyph: 'folder',
      hits: db.cases
        .filter((matter) => matchesCase(queryText, matter, db))
        .map((matter) => ({
          type: 'case',
          id: matter.id,
          text: matter.title,
          sub: [
            matter.ref,
            byId(db.clients, matter.client).name,
            matter.closedOn ? 'Cerrado' : 'Abierto',
          ].join(' · '),
        })),
    })
  if (stage === 4)
    groups.push({
      label: queryText ? 'Recordatorios' : 'Vencidos y para hoy',
      glyph: 'calendar',
      hits: db.reminders
        .filter((reminder) =>
          queryText
            ? matchesReminder(queryText, reminder, db)
            : !reminder.done && reminder.date <= today(),
        )
        .sort((a, b) => Number(a.done) - Number(b.done) || sortDue(a, b))
        .map((reminder) => ({
          type: 'rem',
          id: reminder.id,
          text: reminder.title,
          sub: [
            reminder.done ? 'Completado' : '',
            rel(reminder.date),
            reminder.time,
            db.cases.find((matter) => matter.id === reminder.caseId)?.ref,
          ]
            .filter(Boolean)
            .join(' · '),
        })),
    })
  return groups.filter((group) => group.hits.length)
}
