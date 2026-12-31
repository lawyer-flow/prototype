import type { Editor, Issue, Confirmation } from '../types/dialogs'
import { PHASES, type Database, type Case, type Client, type Reminder } from '../types/records'
import { same, uid, fmt } from '../services/format'
import { upsert, pendingFor, updatePhases, digits } from '../services/records'
import type { Draft } from './draft'

type Warning = Pick<Confirmation, 'title' | 'body' | 'yes'>

type Change = {
  next: Database
  message: string
  warning?: Warning
  open?: { page: 'client' | 'case'; id: string }
}

type Result = Change | Issue
const issue = (field: string, message: string): Issue => ({ field, message })

export function validateFields(form: HTMLFormElement) {
  for (const el of form.elements) {
    if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) || !el.name) continue
    if (el.required && !el.value.trim()) return issue(el.name, 'Completa este campo.')
    if (!el.validity.valid)
      return issue(
        el.name,
        el.type === 'email' ? 'Introduce un correo electrónico válido.' : el.validationMessage,
      )
  }
}

function prepareClient(db: Database, clientRecord: Client | undefined, values: Draft): Result {
  const { name, email, phone, doc, docType, notes } = values
  if (!!doc !== !!docType)
    return issue(
      doc ? 'docType' : 'doc',
      'Indica el tipo y el número de documento o deja ambos vacíos.',
    )
  if (phone && (!/^[+\d ().-]+$/.test(phone) || !digits(phone)))
    return issue(
      'phone',
      'Revisa el teléfono. Usa dígitos, espacios, paréntesis, guiones o el signo +.',
    )
  const id = clientRecord?.id ?? uid()
  const client = {
    id,
    name,
    email,
    phone,
    doc,
    docType,
    notes,
    active: values.active === 'yes',
    createdAt: clientRecord?.createdAt ?? new Date().toISOString(),
  }
  const duplicate =
    doc &&
    db.clients.some(
      (x) =>
        x.id !== id &&
        x.docType === docType &&
        same(x.doc.replace(/\s/g, ''), doc.replace(/\s/g, '')),
    )
  return {
    next: { ...db, clients: upsert(db.clients, client) },
    message: clientRecord ? 'Cliente actualizado' : 'Cliente creado',
    open: clientRecord ? undefined : { page: 'client', id },
    warning: duplicate
      ? {
          title: 'Documento ya registrado',
          body: 'Hay otra ficha con el mismo documento. Revisa si corresponde a la misma persona.',
          yes: 'Guardar igualmente',
        }
      : undefined,
  }
}

function prepareCase(db: Database, matter: Case | undefined, values: Draft): Result {
  const { client, title, ref, area, openedOn } = values
  const owner = db.clients.find((clientRecord) => clientRecord.id === client)
  if (!owner) return issue('client', 'Selecciona el cliente al que pertenece este expediente.')
  if (db.cases.some((x) => x.id !== matter?.id && same(x.ref, ref)))
    return issue('ref', 'Ya existe un expediente con esta referencia.')
  const closedOn = values.status === 'closed' ? values.closedOn : ''
  if (closedOn && closedOn < openedOn)
    return issue('closedOn', 'Elige una fecha de cierre igual o posterior a la apertura.')
  if (matter && closedOn && pendingFor(db, matter.id).length)
    return issue('status', 'Resuelve o reasigna los recordatorios pendientes antes del cierre.')
  const warnings = []
  if (matter && client !== matter.client)
    warnings.push(
      'Las notas, las fases y los recordatorios pasarán con el expediente a ' + owner.name + '.',
    )
  if (matter?.closedOn && !closedOn)
    warnings.push(
      'Al reabrirlo se quitará la fecha de cierre. La demo no conserva un historial de cierres.',
    )
  if (matter && !matter.closedOn && closedOn && matter.phases.some((p) => p.status !== 'Hecha'))
    warnings.push(
      'Quedan fases sin terminar. Conservarán su estado y quedarán bloqueadas hasta reabrir el expediente.',
    )
  const id = matter?.id ?? uid()
  const item = {
    id,
    client,
    title,
    ref,
    area,
    openedOn,
    closedOn,
    notes: matter?.notes ?? '',
    phases: matter?.phases ?? [],
  }
  return {
    next: { ...db, cases: upsert(db.cases, item) },
    message: matter ? 'Expediente actualizado' : 'Expediente creado',
    open: matter ? undefined : { page: 'case', id },
    warning: warnings.length
      ? { title: '¿Guardar estos cambios?', body: warnings.join(' '), yes: 'Guardar cambios' }
      : undefined,
  }
}

function prepareReminder(
  db: Database,
  reminder: Reminder | undefined,
  values: Draft,
  reschedule = false,
): Result {
  const { title, date, time, caseId } = values
  const notice = Number(values.notice)
  if (!Number.isInteger(notice) || notice < 0 || notice > 36500)
    return issue('notice', 'Indica días naturales enteros entre 0 y 36500.')
  const item = {
    title,
    date,
    time,
    caseId,
    notice,
    id: reminder?.id ?? uid(),
    done: reminder?.done ?? false,
    doneOn: reminder?.doneOn ?? '',
  }
  return {
    next: { ...db, reminders: upsert(db.reminders, item) },
    message: reschedule
      ? 'Vencimiento actualizado al ' + fmt(date)
      : reminder
        ? 'Recordatorio actualizado'
        : 'Recordatorio creado',
  }
}

export function prepare(editor: Editor, db: Database, draft: Draft): Result {
  const values = { ...draft }
  for (const field of Object.keys(values) as (keyof Draft)[]) values[field] = values[field].trim()
  switch (editor.kind) {
    case 'client':
      return prepareClient(db, editor.item, values)
    case 'case':
      return prepareCase(db, editor.item, values)
    case 'reminder':
      return prepareReminder(db, editor.item, values, editor.reschedule)
    case 'phase': {
      const { parent, item } = editor
      const status = PHASES.find((s) => s === values.status)
      if (!status || parent.closedOn) return issue('status', 'No se puede actualizar esta fase.')
      const phases = upsert(parent.phases, { name: values.name, status, id: item?.id ?? uid() })
      return {
        next: updatePhases(db, parent, phases),
        message: item ? 'Fase actualizada' : 'Fase añadida',
      }
    }
    case 'notes': {
      const item = { ...editor.item, notes: values.notes }
      const next =
        'name' in item
          ? { ...db, clients: upsert(db.clients, item) }
          : { ...db, cases: upsert(db.cases, item) }
      return { next, message: 'Notas guardadas' }
    }
  }
}
