import type { Database, Case, Client } from '../types/records'
import type { Route } from '../types/navigation'
import { matchesCase, matchesClient } from './records'
export const active = (record: Case | Client) =>
  'active' in record ? record.active : !record.closedOn

export function registry(db: Database, ui: Route, stage: number) {
  const clients = ui.page === 'clients'
  const all = clients ? db.clients : db.cases
  const subset = all.filter((record) =>
    'name' in record ? matchesClient(ui.q, record) : matchesCase(ui.q, record, db),
  )
  const activeCount = subset.filter(active).length
  const items = subset.filter(
    (record) => ui.filter === 'all' || active(record) === (ui.filter === 'active'),
  )
  if (clients)
    items.sort((a, b) => ('name' in a && 'name' in b ? a.name.localeCompare(b.name, 'es') : 0))
  const headers = clients
    ? ['Cliente', 'Teléfono', ...(stage >= 2 ? ['Expedientes abiertos'] : []), 'Estado']
    : ['Expediente', 'Cliente', ...(stage >= 3 ? ['Fases'] : []), 'Estado']
  const options: [string, string, number][] = [
    ['all', 'Todos', subset.length],
    ['active', clients ? 'Activos' : 'Abiertos', activeCount],
    ['inactive', clients ? 'Inactivos' : 'Cerrados', subset.length - activeCount],
  ]
  const placeholder = clients ? 'Nombre, documento o contacto' : 'Referencia, expediente o cliente'
  return { clients, all, options, placeholder, items, headers }
}
