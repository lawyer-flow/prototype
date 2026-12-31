import { useState, type KeyboardEvent, type ChangeEvent, type MouseEvent } from 'react'
import { useDemo } from './useDemo'
import { byId, searchGroups, type Hit } from '../services/records'
import { focusAfterRender } from '../services/navigation'
export const hitId = (hit: Hit) => 'hit-' + hit.type + '-' + hit.id

export function useFinder() {
  const { db, stage, nav, dialogs, ui } = useDemo()
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const groups = searchGroups(db, stage, query)
  const list = groups.flatMap((g) => g.hits)
  const active = list[index]
  const hint =
    stage === 1
      ? 'Nombre, teléfono o correo'
      : stage < 4
        ? 'Buscar cliente o expediente'
        : 'Buscar cliente, expediente o recordatorio'

  function open(hit: Hit) {
    if (hit.type === 'rem') {
      dialogs.open({ kind: 'reminder', item: byId(db.reminders, hit.id) })
      return
    }
    dialogs.close()
    if (ui.page === hit.type && ui.id === hit.id) focusAfterRender('#title')
    else nav.go(hit.type, hit.id)
  }

  function handleClick(event: MouseEvent<HTMLElement>) {
    const hit = list.find((h) => hitId(h) === event.currentTarget.id)
    if (hit) open(hit)
  }

  function handleQuery(event: ChangeEvent<HTMLInputElement>) {
    setQuery(event.currentTarget.value)
    setIndex(0)
  }

  function handleKey(event: KeyboardEvent) {
    if (event.key === 'Enter' && active) {
      event.preventDefault()
      open(active)
      return
    }
    if (!list.length || !['ArrowUp', 'ArrowDown'].includes(event.key)) return
    event.preventDefault()
    const next = (index + (event.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length
    setIndex(next)
    document.getElementById(hitId(list[next]))?.scrollIntoView({ block: 'nearest' })
  }
  return { hint, query, active, groups, handleClick, handleQuery, handleKey }
}
