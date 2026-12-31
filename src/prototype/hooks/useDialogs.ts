import { useState, useEffect } from 'react'
import type { Dialog, Confirmation } from '../types/dialogs'

export function useDialogs() {
  const [dialog, setDialog] = useState<Dialog | null>(null)
  const [confirmation, confirm] = useState<Confirmation | null>(null)
  const [dirty, setDirty] = useState(false)
  function open(value: Dialog | null) {
    setDirty(false)
    confirm(null)
    setDialog(value)
  }
  function close() {
    open(null)
  }
  function dismiss() {
    confirm(null)
  }
  function accept() {
    dismiss()
    confirmation?.perform()
  }
  function requestDiscard(after?: () => void) {
    function discard() {
      close()
      after?.()
    }
    if (!dirty) {
      discard()
      return
    }
    confirm({
      title: after ? '¿Descartar los cambios y salir?' : '¿Descartar los cambios?',
      body: 'Se perderá lo que has escrito en este formulario.',
      yes: after ? 'Descartar y salir' : 'Descartar',
      no: 'Seguir editando',
      destructive: true,
      perform: discard,
    })
  }
  function cancel() {
    requestDiscard()
  }
  useEffect(() => {
    if (!dirty) return
    function warn(event: BeforeUnloadEvent) {
      event.preventDefault()
      event.returnValue = true
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])
  return {
    dialog,
    open,
    close,
    cancel,
    confirmation,
    confirm,
    dismiss,
    accept,
    dirty,
    setDirty,
    requestDiscard,
  }
}
