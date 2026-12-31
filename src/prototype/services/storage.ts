import { PHASES, type Database } from '../types/records'
import { validDate } from './format'

function object(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object'
}

function fields<K extends string>(
  o: unknown,
  ...keys: K[]
): o is Record<K, string> & Record<string, unknown> {
  return object(o) && keys.every((key) => typeof o[key] === 'string')
}

export function validDatabase(value: unknown): value is Database {
  if (!object(value) || value.version !== 1) return false
  const { clients, cases, reminders } = value
  if (!Array.isArray(clients) || !Array.isArray(cases) || !Array.isArray(reminders)) return false
  const ids = new Set<string>()
  const clientIds = new Set<string>()
  const closed = new Map<string, boolean>()
  function unique(id: string) {
    if (!/^[a-zA-Z0-9-]+$/.test(id) || ids.has(id)) return false
    ids.add(id)
    return true
  }
  for (const c of clients as unknown[]) {
    if (
      !fields(c, 'id', 'name', 'docType', 'doc', 'email', 'phone', 'notes', 'createdAt') ||
      !unique(c.id) ||
      !c.name.trim() ||
      typeof c.active !== 'boolean' ||
      !!c.doc !== !!c.docType
    )
      return false
    clientIds.add(c.id)
  }
  for (const e of cases as unknown[]) {
    if (
      !fields(e, 'id', 'ref', 'title', 'area', 'notes', 'client', 'openedOn', 'closedOn') ||
      !unique(e.id) ||
      !e.title.trim() ||
      !e.ref.trim() ||
      !clientIds.has(e.client) ||
      !validDate(e.openedOn) ||
      (e.closedOn && (!validDate(e.closedOn) || e.closedOn < e.openedOn)) ||
      !Array.isArray(e.phases)
    )
      return false
    for (const phase of e.phases as unknown[]) {
      if (
        !fields(phase, 'id', 'name', 'status') ||
        !unique(phase.id) ||
        !phase.name.trim() ||
        !PHASES.some((s) => s === phase.status)
      )
        return false
    }
    closed.set(e.id, !!e.closedOn)
  }
  for (const r of reminders as unknown[]) {
    if (
      !fields(r, 'id', 'title', 'caseId', 'time', 'doneOn', 'date') ||
      !unique(r.id) ||
      !r.title.trim() ||
      !validDate(r.date) ||
      (r.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(r.time))
    )
      return false
    if (
      typeof r.notice !== 'number' ||
      !Number.isInteger(r.notice) ||
      r.notice < 0 ||
      r.notice > 36500 ||
      typeof r.done !== 'boolean' ||
      (r.done && !validDate(r.doneOn))
    )
      return false
    if (r.caseId && (!closed.has(r.caseId) || (closed.get(r.caseId) && !r.done))) return false
  }
  return true
}

export const storageMessages = {
  ready: '',
  stale: 'Hay cambios en otra pestaña. Recarga antes de editar.',
  damaged:
    'Datos locales incompatibles. Estás viendo una copia temporal. Puedes restablecer la demo desde el menú del despacho.',
  offline:
    'Almacenamiento no disponible. Los cambios solo durarán hasta cerrar o recargar esta pestaña.',
}

export interface Stored {
  db: Database
  source: string | null
  status: keyof typeof storageMessages
}

export function readDatabase(key: string, sample: () => Database): Stored {
  let source = null
  try {
    source = localStorage.getItem(key)
    if (source === null) return { db: sample(), source, status: 'ready' }
    const db: unknown = JSON.parse(source)
    if (validDatabase(db)) return { db, source, status: 'ready' }
  } catch {
    if (source === null) return { db: sample(), source, status: 'offline' }
  }
  return { db: sample(), source, status: 'damaged' }
}

export function saveDatabase(key: string, current: Stored, db: Database, reset = false): Stored {
  if (!validDatabase(db))
    throw new Error('No se puede guardar. Revisa las relaciones y las fechas.')
  if (!reset && (current.status === 'damaged' || current.status === 'offline'))
    return { ...current, db }
  try {
    if (!reset && (current.status === 'stale' || localStorage.getItem(key) !== current.source))
      return { ...current, status: 'stale' }
    const source = JSON.stringify(db)
    localStorage.setItem(key, source)
    return { db, source, status: 'ready' }
  } catch {
    return { db, source: null, status: 'offline' }
  }
}
