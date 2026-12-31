import { Action } from '../components/Controls'
import { useDemo } from '../hooks/useDemo'
import { Modal, ModalHeader } from './Modal'
import { Finder } from './Finder'
import { EditorForm } from '../forms/EditorForm'
import type { Dialog } from '../types/dialogs'

function DemoInfo() {
  const { stage, dialogs, reset } = useDemo()
  function requestReset() {
    dialogs.confirm({
      title: '¿Restablecer la demo?',
      body: 'Se sustituirán todos los cambios de esta versión por los ejemplos iniciales.',
      yes: 'Restablecer',
      destructive: true,
      perform: reset,
    })
  }
  return (
    <>
      <ModalHeader title="Demo local" />
      <div className="form-body">
        <p>
          Utiliza solo datos ficticios. La información de esta prueba se guarda en este navegador
          cuando el almacenamiento está disponible.
        </p>
        {stage === 4 ? (
          <p>
            La agenda usa la fecha de Madrid. Los avisos se muestran dentro de la aplicación. No se
            envían notificaciones ni se calculan plazos judiciales.
          </p>
        ) : (
          <p>Demostración del sprint {stage}.</p>
        )}
        <p className="muted">Lawyer Flow · Versión 11</p>
      </div>
      <div className="actions">
        <Action act="reset" glyph="refresh" onClick={requestReset}>
          Restablecer demo
        </Action>
        <Action act="cancel" className="btn primary" onClick={dialogs.close}>
          Cerrar
        </Action>
      </div>
    </>
  )
}

function DialogBody({ dialog }: { dialog: Dialog }) {
  if (dialog.kind === 'demo') return <DemoInfo />
  if (dialog.kind === 'search') return <Finder />
  return <EditorForm editor={dialog} />
}

export function Dialogs() {
  const {
    dialogs: { dialog, confirmation: ask, dismiss, accept },
  } = useDemo()
  return (
    <>
      {dialog && (
        <Modal key={dialog.kind} finder={dialog.kind === 'search'}>
          <DialogBody dialog={dialog} />
        </Modal>
      )}
      {ask && (
        <Modal ask>
          <div className="question">
            <h2 id="question">{ask.title}</h2>
            <p id="reason">{ask.body}</p>
          </div>
          <div className="actions">
            <Action act="no" onClick={dismiss}>
              {ask.no ?? 'Cancelar'}
            </Action>
            <Action
              act="yes"
              className={ask.destructive ? 'btn destructive' : 'btn primary'}
              onClick={accept}
            >
              {ask.yes}
            </Action>
          </div>
        </Modal>
      )}
    </>
  )
}
