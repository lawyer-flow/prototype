import { animateTaskExit } from '../services/motion'
import { useRemoval } from './useRemoval'
import { useDemo } from './useDemo'
import type { Reminder } from '../types/records'
import { upsert } from '../services/records'
import { today } from '../services/format'
import { focusKey, focusAfterRender } from '../services/navigation'
import type { MouseEvent } from 'react'

export function useTask(item: Reminder) {
  const { db, data, nav, dialogs, matter } = useDemo()
  const linked = matter(item.caseId)

  function edit() {
    dialogs.open({ kind: 'reminder', item })
  }

  function openCase() {
    if (linked) nav.go('case', linked.id)
  }

  function reschedule() {
    dialogs.open({ kind: 'reminder', item, reschedule: true })
  }

  function handleRow(event: MouseEvent<HTMLElement>) {
    if (
      event.target instanceof Element &&
      !event.target.closest('button,input,.popover') &&
      !window.getSelection()?.toString()
    ) {
      event.currentTarget
        .querySelector<HTMLButtonElement>('.task-name')
        ?.focus({ preventScroll: true })
      edit()
    }
  }

  function toggle() {
    if (item.done && linked?.closedOn) {
      dialogs.confirm({
        title: 'El expediente está cerrado',
        body: 'Para reabrir el recordatorio, abre primero su expediente o cambia la vinculación.',
        yes: 'Editar vínculo',
        perform: edit,
      })
      return
    }
    const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-row] .check'))
    const i = buttons.findIndex((b) => b.dataset.id === item.id)
    const target = focusKey(
      buttons[i + 1] ?? buttons[i - 1] ?? document.querySelector('.tab[aria-pressed=true]'),
    )
    const updated = { ...item, done: !item.done, doneOn: item.done ? '' : today() }
    if (
      data.save(
        { ...db, reminders: upsert(db.reminders, updated) },
        item.done ? 'Recordatorio reabierto' : 'Recordatorio completado',
      )
    ) {
      animateTaskExit(buttons[i]?.closest<HTMLElement>('.task') ?? null)
      focusAfterRender(target)
    }
  }
  const remove = useRemoval()

  function handleOption(value: string) {
    if (value === 'edit') edit()
    if (value === 'date') reschedule()
    if (value === 'toggle') toggle()
    if (value === 'delete') remove({ kind: 'reminder', item })
  }
  return { linked, edit, openCase, reschedule, handleRow, toggle, handleOption }
}
