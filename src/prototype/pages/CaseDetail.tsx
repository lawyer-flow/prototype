import { useDemo } from '../hooks/useDemo'
import { Action, Empty, Title } from '../components/Controls'
import { Block, Info, Notes } from '../components/DetailBlocks'
import { Icon } from '../components/Icon'
import type { Case, Client } from '../types/records'
import { fmt } from '../services/format'
import { pendingFor } from '../services/records'
import { Task } from '../components/Task'
import { Phases } from '../components/Phases'
import { Status } from '../components/RegisterRow'

function Owner({ client, cls = '' }: { client: Client; cls?: string }) {
  const { nav } = useDemo()

  function openClient() {
    nav.go('client', client.id)
  }
  return (
    <Action act="client" className={'text-btn ' + cls} targetId={client.id} onClick={openClient}>
      {client.name}
      <Icon name="next" />
    </Action>
  )
}

export function CaseDetail({ item: matter }: { item: Case }) {
  const { db, person, stage, dialogs } = useDemo()
  const owner = person(matter.client)
  const tasks = pendingFor(db, matter.id)

  function edit() {
    dialogs.open({ kind: 'case', item: matter })
  }

  function addReminder() {
    dialogs.open({ kind: 'reminder', caseId: matter.id })
  }
  return (
    <>
      <Title
        name={matter.title}
        sub={
          <>
            {matter.ref}
            <span>·</span>
            <Status open={!matter.closedOn} isCase />
            <span>·</span>
            <Owner client={owner} cls="owner-link" />
          </>
        }
        action={
          <Action act="edit-case" onClick={edit} glyph="edit" targetId={matter.id}>
            Editar expediente
          </Action>
        }
      />
      <div className="split">
        <div className="stack">
          {stage >= 3 && <Phases item={matter} />}
          <Notes item={matter} />
        </div>
        <div className="stack">
          {stage >= 4 && (
            <Block
              title="Recordatorios"
              glyph="calendar"
              action={
                !matter.closedOn && (
                  <Action
                    act="add-linked"
                    onClick={addReminder}
                    glyph="plus"
                    className="text-btn"
                    targetId={matter.id}
                  >
                    Añadir
                  </Action>
                )
              }
            >
              {tasks.length ? (
                tasks.map((reminder) => <Task key={reminder.id} item={reminder} compact />)
              ) : (
                <Empty title="Sin recordatorios pendientes" />
              )}
            </Block>
          )}
          <Block title="Datos del expediente" glyph="folder">
            <dl>
              <Info name="Cliente">
                <Owner client={owner} />
              </Info>
              <Info name="Área jurídica">{matter.area}</Info>
              <Info name="Fecha de apertura">{fmt(matter.openedOn)}</Info>
              {matter.closedOn && <Info name="Fecha de cierre">{fmt(matter.closedOn)}</Info>}
            </dl>
          </Block>
        </div>
      </div>
    </>
  )
}
