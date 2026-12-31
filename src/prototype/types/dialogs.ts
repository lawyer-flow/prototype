import type { Case, Client, Phase, Reminder } from './records'

export type Editor =
  | { kind: 'client'; item?: Client; nextCase?: boolean }
  | { kind: 'case'; item?: Case; clientId?: string }
  | { kind: 'phase'; item?: Phase; parent: Case }
  | { kind: 'notes'; item: Client | Case }
  | { kind: 'reminder'; item?: Reminder; caseId?: string; reschedule?: boolean }

export type Dialog = Editor | { kind: 'search' } | { kind: 'demo' }

export type Confirmation = {
  title: string
  body: string
  yes: string
  no?: string
  destructive?: boolean
  perform: () => void
}

export type Issue = { field: string; message: string }
