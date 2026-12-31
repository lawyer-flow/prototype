export const PHASES = ['Pendiente', 'En curso', 'Hecha'] as const

export type PhaseStatus = (typeof PHASES)[number]

export type Phase = { id: string; name: string; status: PhaseStatus }

export type Database = { version: 1; clients: Client[]; cases: Case[]; reminders: Reminder[] }

export type Client = {
  id: string
  name: string
  createdAt: string
  phone: string
  email: string
  active: boolean
  notes: string
  doc: string
  docType: string
}

export type Case = {
  id: string
  title: string
  ref: string
  area: string
  client: string
  notes: string
  openedOn: string
  closedOn: string
  phases: Phase[]
}

export type Reminder = {
  id: string
  title: string
  caseId: string
  date: string
  time: string
  notice: number
  done: boolean
  doneOn: string
}
