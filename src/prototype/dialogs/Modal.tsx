import {
  useLayoutEffect,
  useRef,
  type ReactNode,
  type SyntheticEvent,
  type MouseEvent,
} from 'react'
import { Action } from '../components/Controls'
import { useDemo } from '../hooks/useDemo'

type Props = { children: ReactNode; ask?: boolean; finder?: boolean }

export function Modal({ ask, finder, children }: Props) {
  const { dialogs } = useDemo()
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    const opener = document.activeElement
    window.frameElement?.scrollIntoView({ block: 'nearest' })
    dialog.showModal()
    dialog
      .querySelector<HTMLElement>('#everywhere,.form-body input,.form-body textarea')
      ?.focus({ preventScroll: true })
    return () => {
      dialog.close()
      // Two stacked dialogs can unmount together before the browser restores focus.
      queueMicrotask(() => {
        if (
          document.activeElement === document.body &&
          opener instanceof HTMLElement &&
          opener.isConnected
        )
          opener.focus({ preventScroll: true })
      })
    }
  }, [])
  function handleCancel(event: SyntheticEvent) {
    event.preventDefault()
    if (ask) dialogs.dismiss()
    else dialogs.cancel()
  }
  function handleBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (!finder || event.target !== event.currentTarget) return
    const bounds = event.currentTarget.getBoundingClientRect()
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      dialogs.close()
  }
  return (
    <dialog
      id={ask ? 'ask' : 'modal'}
      ref={ref}
      className={finder ? 'finder' : undefined}
      aria-labelledby={ask ? 'question' : 'modal-title'}
      aria-describedby={ask ? 'reason' : undefined}
      onClick={handleBackdrop}
      onCancel={handleCancel}
    >
      {children}
    </dialog>
  )
}

export function ModalHeader({ title }: { title: string }) {
  const { dialogs } = useDemo()
  return (
    <div className="modal-head">
      <h2 id="modal-title">{title}</h2>
      <Action act="cancel" className="icon" label="Cerrar" glyph="close" onClick={dialogs.cancel} />
    </div>
  )
}
