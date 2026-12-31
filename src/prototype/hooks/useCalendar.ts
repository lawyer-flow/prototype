import { useSyncExternalStore, type KeyboardEvent, type MouseEvent } from 'react'
import { useDemo } from './useDemo'
import { shift, monthBy, today } from '../services/format'
import { focusAfterRender } from '../services/navigation'
import { motion } from '../services/motion'
const mobile = matchMedia('(max-width: 900px)')
const subscribe = (notify: () => void) => {
  mobile.addEventListener('change', notify)
  return () => mobile.removeEventListener('change', notify)
}
const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }
const selector = (date: string) => '.day[data-id="' + date + '"]'

export function useCalendar() {
  const { ui, nav } = useDemo()
  const small = useSyncExternalStore(subscribe, () => mobile.matches)

  function handleDay(event: MouseEvent<HTMLButtonElement>) {
    const date = event.currentTarget.value
    nav.update({
      folded: [],
      date: ui.date === date ? '' : date,
      month: monthBy(date),
      calendar: false,
    })
    focusAfterRender(small ? '.mobile-cal' : selector(date), true)
  }

  function handleArrow(event: KeyboardEvent<HTMLButtonElement>) {
    const offset = offsets[event.key]
    if (!offset) return
    event.preventDefault()
    const date = shift(event.currentTarget.value, offset)
    if (monthBy(date) !== ui.month) nav.update({ month: monthBy(date) })
    focusAfterRender(selector(date), true)
  }

  function handleMonth(event: MouseEvent<HTMLButtonElement>) {
    const n = Number(event.currentTarget.value)
    nav.update({ month: monthBy(ui.month, n) })
    motion(document.querySelector('.grid-days'), [
      { transform: 'translateX(' + n * 8 + 'px)', opacity: 0.55 },
      { transform: 'none', opacity: 1 },
    ])
  }

  function handleToday() {
    nav.update({ date: '', folded: [], month: monthBy(today()) })
    focusAfterRender('.day.today')
  }
  return { inert: small && !ui.calendar, handleMonth, handleToday, handleDay, handleArrow }
}
