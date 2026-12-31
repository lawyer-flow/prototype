import { useDemo } from '../hooks/useDemo'
import { Action, Empty, Title } from '../components/Controls'
import { Block, Info, Notes } from '../components/DetailBlocks'
import { Icon } from '../components/Icon'
import { many } from '../services/format'
import { casesOf, openCount } from '../services/records'
import type { Client } from '../types/records'
import { CaseLink, Status } from '../components/RegisterRow'

export function ClientDetail({ item: client }: { item: Client }) {
  const { db, stage, newCase, dialogs } = useDemo()
  const list = casesOf(db, client.id)

  function edit() {
    dialogs.open({ kind: 'client', item: client })
  }

  function createCase() {
    newCase(client.id)
  }
  return (
    <>
      <Title
        name={client.name}
        sub={
          <>
            <Status open={client.active} />
            {stage >= 2 && (
              <>
                <span>·</span>
                {many(openCount(list), 'expediente abierto', 'expedientes abiertos')}
              </>
            )}
          </>
        }
        action={
          <Action act="edit-client" onClick={edit} glyph="edit" targetId={client.id}>
            Editar cliente
          </Action>
        }
      />
      <div className="split">
        <div className="stack">
          {stage >= 2 && (
            <Block
              title="Expedientes"
              glyph="folder"
              action={
                <Action
                  act="new-case"
                  onClick={createCase}
                  glyph="plus"
                  className="text-btn"
                  targetId={client.id}
                >
                  Nuevo expediente
                </Action>
              }
            >
              {list.length ? (
                list.map((matter) => (
                  <div
                    key={matter.id}
                    className="case-item"
                    data-target={matter.id}
                    data-type="case"
                  >
                    <Icon name="folder" />
                    <div>
                      <CaseLink item={matter} />
                    </div>
                    <Status open={!matter.closedOn} isCase />
                    <Icon name="next" />
                  </div>
                ))
              ) : (
                <Empty title="Sin expedientes" body="Puedes abrir el primero para este cliente." />
              )}
            </Block>
          )}
          <Notes item={client} />
        </div>
        <div className="stack">
          <Block title="Contacto" glyph="user">
            <dl>
              <Info name="Teléfono">{client.phone}</Info>
              <Info name="Correo electrónico">{client.email}</Info>
              <Info name="Documento">
                {client.doc ? client.docType + ' · ' + client.doc : 'Sin registrar'}
              </Info>
            </dl>
          </Block>
        </div>
      </div>
    </>
  )
}
