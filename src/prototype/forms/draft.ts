import type { Editor } from '../types/dialogs'
import type { Database } from '../types/records'
import { today, fmt, validDate, alertDate, same } from '../services/format'
import { byId } from '../services/records'
const empty = {
  name: '',
  phone: '',
  email: '',
  docType: '',
  doc: '',
  active: 'yes',
  notes: '',
  title: '',
  ref: '',
  client: '',
  area: '',
  openedOn: '',
  closedOn: '',
  status: '',
  date: '',
  time: '',
  caseId: '',
  notice: '0',
}

export type Draft = typeof empty

export type FieldName = keyof Draft

function nextReference(db: Database) {
  const numbers = db.cases.map((item) => Number(/^EXP-(\d+)$/i.exec(item.ref)?.[1] ?? 0))
  return 'EXP-' + String(1 + Math.max(0, ...numbers)).padStart(3, '0')
}

export function initialDraft(editor: Editor, db: Database, date: string): Draft {
  switch (editor.kind) {
    case 'client': {
      const client = editor.item
      return client
        ? {
            ...empty,
            name: client.name,
            phone: client.phone,
            email: client.email,
            doc: client.doc,
            docType: client.docType,
            active: client.active ? 'yes' : 'no',
            notes: client.notes,
          }
        : empty
    }
    case 'case': {
      const matter = editor.item
      return {
        ...empty,
        title: matter?.title ?? '',
        ref: matter?.ref ?? nextReference(db),
        client: matter?.client ?? editor.clientId ?? '',
        area: matter?.area ?? '',
        openedOn: matter?.openedOn ?? today(),
        closedOn: matter?.closedOn || today(),
        status: matter?.closedOn ? 'closed' : 'open',
      }
    }
    case 'notes':
      return { ...empty, notes: editor.item.notes }
    case 'phase':
      return { ...empty, name: editor.item?.name ?? '', status: editor.item?.status ?? 'Pendiente' }
    case 'reminder': {
      const reminder = editor.item
      return {
        ...empty,
        title: reminder?.title ?? '',
        caseId: reminder?.caseId ?? editor.caseId ?? '',
        date: reminder?.date || date || today(),
        time: reminder?.time ?? '',
        notice: String(reminder?.notice ?? 0),
      }
    }
  }
}

export function formLabels(editor: Editor) {
  const edit = !!editor.item
  const save = 'Guardar cambios'
  switch (editor.kind) {
    case 'client':
      return edit ? ['Editar cliente', save] : ['Nuevo cliente', 'Crear cliente']
    case 'case':
      return edit ? ['Editar expediente', save] : ['Nuevo expediente', 'Crear expediente']
    case 'phase':
      return edit ? ['Editar fase', save] : ['Nueva fase', 'Añadir fase']
    case 'notes':
      return ['Notas del ' + ('name' in editor.item ? 'cliente' : 'expediente'), save]
    case 'reminder':
      return editor.reschedule
        ? ['Cambiar fecha', 'Cambiar fecha']
        : edit
          ? ['Editar recordatorio', save]
          : ['Nuevo recordatorio', 'Crear recordatorio']
  }
}

export function clientOptions(db: Database) {
  return [
    { value: '', label: 'Seleccionar cliente' },
    ...db.clients.map((client) => {
      const duplicate = db.clients.some((x) => x.id !== client.id && same(x.name, client.name))
      const label =
        client.name +
        (client.active ? '' : ' · Inactivo') +
        (duplicate ? ' · ' + (client.email || client.phone || client.id.slice(-6)) : '')
      return { value: client.id, label }
    }),
  ]
}

export function caseOptions(db: Database, current: string) {
  const cases = db.cases.filter((matter) => !matter.closedOn || matter.id === current)
  return [
    { value: '', label: 'Sin expediente' },
    ...cases.map((matter) => ({
      value: matter.id,
      label:
        [matter.ref, byId(db.clients, matter.client).name, matter.title].join(' · ') +
        (matter.closedOn ? ' (cerrado)' : ''),
    })),
  ]
}

export function preview({ date, notice }: Draft) {
  const days = Number(notice)
  if (!validDate(date) || !Number.isInteger(days) || days < 0 || days > 36500) return ''
  const late = date < today()
  const alert = days
    ? 'Aviso desde el ' + fmt(alertDate({ notice: days, date })) + '. '
    : 'Sin aviso previo. '
  return (
    (late ? 'Venció el ' : 'Vence el ') +
    fmt(date) +
    '. ' +
    (late ? '' : alert) +
    'Solo hay avisos en la agenda. La hora ordena las tareas del día.'
  )
}

export function dateRange({ openedOn, closedOn, status }: Draft) {
  return (
    (validDate(openedOn) ? 'Apertura el ' + fmt(openedOn) + '. ' : '') +
    (status === 'closed' && validDate(closedOn) ? 'Cierre el ' + fmt(closedOn) + '.' : '')
  )
}
