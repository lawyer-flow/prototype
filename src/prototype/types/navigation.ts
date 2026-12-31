export const labels = { agenda: 'Recordatorios', clients: 'Clientes', cases: 'Expedientes' }

export type Section = keyof typeof labels

export type Page = Section | 'client' | 'case'

export type Stage = 1 | 2 | 3 | 4

export interface Route {
  page: Page
  id: string
  stage: Stage
  q: string
  filter: 'all' | 'active' | 'inactive'
  date: string
  month: string
  calendar: boolean
  folded: string[]
  done: boolean
  from: string
  pos: number
  focus: string
  step: number
}
