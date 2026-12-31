import type { Case, Client } from '../types/records'
import { useDemo } from '../hooks/useDemo'
import { Action } from './Controls'
import { Icon } from './Icon'
import { active } from '../services/register'
import { initials, casesOf, openCount, phaseSummary } from '../services/records'

export function Status({ open, isCase = false }: { open: boolean; isCase?: boolean }) {
  return (
    <span className={'state ' + (open ? 'open' : '')}>
      {open ? (isCase ? 'Abierto' : 'Activo') : isCase ? 'Cerrado' : 'Inactivo'}
    </span>
  )
}

export function CaseLink({ item }: { item: Case }) {
  const { nav } = useDemo()

  function handleOpen() {
    nav.go('case', item.id)
  }
  return (
    <>
      <Action act="case" onClick={handleOpen} className="row-title" targetId={item.id}>
        {item.title}
      </Action>
      <small>
        {item.ref}
        {item.area && ' · ' + item.area}
      </small>
    </>
  )
}

function Summary({ item }: { item: Case }) {
  const { n, total, label, title } = phaseSummary(item)
  return total ? (
    <div className="phase-summary" title={title}>
      {label}
      <small>
        {n} de {total} completadas
      </small>
    </div>
  ) : (
    <span className="muted">Sin fases</span>
  )
}

function ClientRow({ item: client }: { item: Client }) {
  const { stage, db, nav } = useDemo()
  const n = openCount(casesOf(db, client.id))

  function handleOpen() {
    nav.go('client', client.id)
  }
  return (
    <>
      <td>
        <div className="person">
          <span className="avatar" aria-hidden="true">
            {initials(client.name)}
          </span>
          <div>
            <Action act="client" onClick={handleOpen} className="row-title" targetId={client.id}>
              {client.name}
            </Action>
            <small>{client.email || 'Sin correo'}</small>
          </div>
        </div>
      </td>
      <td className="phone">{client.phone || '—'}</td>
      {stage >= 2 && (
        <td className="number">
          {n}
          <span className="mobile"> {n === 1 ? 'expediente abierto' : 'expedientes abiertos'}</span>
        </td>
      )}
    </>
  )
}

export function RegisterRow({ item: record }: { item: Case | Client }) {
  const { stage, person } = useDemo()
  const clients = 'name' in record
  return (
    <tr data-target={record.id} data-type={clients ? 'client' : 'case'}>
      {'name' in record ? (
        <ClientRow item={record} />
      ) : (
        <>
          <td>
            <CaseLink item={record} />
          </td>
          <td className="owner">{person(record.client).name}</td>
          {stage >= 3 && (
            <td className="summary">
              <Summary item={record} />
            </td>
          )}
        </>
      )}
      <td className="state-col">
        <Status open={active(record)} isCase={!clients} />
      </td>
      <td className="arrow">
        <Icon name="next" />
      </td>
    </tr>
  )
}
