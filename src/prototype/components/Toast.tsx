import { useDemo } from '../hooks/useDemo'
import { Action } from './Controls'

export function Toast() {
  const {
    data: { toast, undo, dismiss, setPaused },
  } = useDemo()
  function pause() {
    setPaused(true)
  }
  function resume() {
    setPaused(false)
  }
  return (
    <div
      id="toast"
      role="status"
      hidden={!toast}
      onFocus={pause}
      onBlur={resume}
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      {toast?.message}
      {toast?.undo && (
        <Action act="undo" className="undo" onClick={undo}>
          Deshacer
        </Action>
      )}
      <Action act="dismiss" className="icon" label="Cerrar aviso" glyph="close" onClick={dismiss} />
    </div>
  )
}
