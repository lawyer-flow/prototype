import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import { useDatabase } from './useDatabase'
import { useNavigation } from './useNavigation'
import { useAppearance } from './useAppearance'
import { useDialogs } from './useDialogs'
import type { Stored } from '../services/storage'
import type { Config } from '../services/config'
import { monthBy, today } from '../services/format'
import { animateProgress } from '../services/motion'
import { focusAfterRender } from '../services/navigation'
import { byId } from '../services/records'
import { sampleFor } from '../data/sample'

export function useWorkspace(config: Config, initial: Stored) {
  const data = useDatabase(config.key, initial)
  const dialogs = useDialogs()
  const nav = useNavigation(config, data.db, dialogs)
  const theme = useAppearance(config)
  const { ui } = nav
  const [date, setDate] = useState(today)
  const previousPercent = useRef<string | undefined>(undefined)
  useLayoutEffect(() => {
    animateProgress(previousPercent.current)
    previousPercent.current = document.querySelector<HTMLElement>('.day-panel')?.dataset.percent
  }, [data.db, ui.date])

  function clear() {
    nav.update({ folded: [], q: '' })
    focusAfterRender('#query')
  }
  function resetFilters() {
    nav.update({ folded: [], q: '', filter: 'all', date: '' })
    focusAfterRender('#query')
  }
  function openSearch() {
    dialogs.open({ kind: 'search' })
  }
  function reset() {
    if (!data.save(sampleFor(config.stage), 'Demo restablecida', 'reset')) return
    nav.reset()
    dialogs.close()
    focusAfterRender('#title')
  }
  function newCase(clientId = '') {
    if (data.db.clients.length) {
      dialogs.open({ kind: 'case', clientId })
      return
    }
    dialogs.confirm({
      title: 'Primero necesitas un cliente',
      body: 'Crearemos la ficha y después podrás abrir su expediente.',
      yes: 'Crear cliente',
      perform: () => dialogs.open({ kind: 'client', nextCase: true }),
    })
  }
  const tick = useEffectEvent(() => {
    const next = today()
    if (next === date || dialogs.dialog) return
    if (ui.month === monthBy(date) && !ui.date) nav.update({ month: monthBy(next) })
    setDate(next)
  })
  const shortcut = useEffectEvent((event: KeyboardEvent) => {
    const target = event.target
    if (
      event.defaultPrevented ||
      !(target instanceof HTMLElement) ||
      dialogs.dialog ||
      dialogs.confirmation ||
      target.closest('.popover')
    )
      return
    const command = event.ctrlKey || event.metaKey
    if (command && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      openSearch()
      return
    }
    if (target.id === 'query' && event.key === 'Escape') {
      clear()
      return
    }
    if (target.matches('input,textarea,[contenteditable]')) return
    if (command && !event.shiftKey && event.key.toLowerCase() === 'z' && data.toast?.undo) {
      event.preventDefault()
      data.undo()
    }
    if (event.key === '/' && !command && document.getElementById('query')) {
      event.preventDefault()
      document.getElementById('query')?.focus()
    }
    if (event.key === 'Escape' && ui.calendar) {
      nav.update({ calendar: false })
      focusAfterRender('.mobile-cal')
    }
  })
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => shortcut(event)
    const checkDay = () => tick()
    const timer = setInterval(checkDay, 30000)
    document.addEventListener('visibilitychange', checkDay)
    document.addEventListener('keydown', handleKey)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', checkDay)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])
  return {
    config,
    data,
    db: data.db,
    theme,
    nav,
    ui,
    stage: config.stage,
    dialogs,
    date,
    clear,
    resetFilters,
    reset,
    newCase,
    openSearch,
    person: (id: string) => byId(data.db.clients, id),
    matter: (id: string) => data.db.cases.find((item) => item.id === id),
  }
}
