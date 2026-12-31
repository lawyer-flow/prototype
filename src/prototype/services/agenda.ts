import type { Database, Reminder } from '../types/records'
import type { Route } from '../types/navigation'
import {
  today,
  shift,
  monthBy,
  asDate,
  full,
  many,
  sortDue,
  brief,
  rel,
  early,
  alertDate,
  fmt,
} from './format'
import { matchesReminder } from './records'

export function agendaItems(db: Database, ui: Route) {
  const filtered = db.reminders.filter((reminder) => matchesReminder(ui.q, reminder, db))
  const subset = filtered.filter((reminder) => !ui.date || reminder.date === ui.date)
  const completedCount = subset.filter((reminder) => reminder.done).length
  const list = subset
    .filter((reminder) => reminder.done === ui.done)
    .sort(ui.done ? (a, b) => b.doneOn.localeCompare(a.doneOn) || sortDue(b, a) : sortDue)

  return { filtered, list, pending: subset.length - completedCount, done: completedCount }
}

export function reminderGroups(list: Reminder[], done: boolean) {
  const date = today()
  if (done) return [{ title: 'Completados', glyph: 'tick', cls: 'good', items: list }] as const
  return [
    {
      title: 'Vencidos',
      glyph: 'alert',
      cls: 'late',
      items: list.filter((reminder) => reminder.date < date),
    },
    {
      title: 'Hoy',
      glyph: 'today',
      cls: 'current',
      items: list.filter((reminder) => reminder.date === date),
    },
    {
      title: 'Próximos',
      glyph: 'upcoming',
      cls: '',
      items: list.filter((reminder) => reminder.date > date),
    },
  ] as const
}

export function calendarDays(filtered: Reminder[], ui: Route) {
  const month = ui.month,
    start = shift(month, -((asDate(month).getUTCDay() + 6) % 7)),
    next = monthBy(month, 1)
  const counts = new Map<string, number>()
  for (const reminder of filtered)
    if (reminder.done === ui.done) counts.set(reminder.date, (counts.get(reminder.date) || 0) + 1)
  const current = today()
  const target = ui.date || current
  const tabbable = monthBy(target) === month ? target : month
  const days = []
  for (let i = 0; i < 42; i++) {
    const d = shift(start, i)
    if (i === 35 && d >= next) break
    const amount = counts.get(d) || 0,
      isToday = d === current
    const cls = [
      'day',
      isToday ? 'today' : '',
      d < month || d >= next ? 'out' : '',
      amount ? (ui.done ? 'marked finished' : d < current ? 'marked late' : 'marked') : '',
    ].join(' ')
    const label = full(d) + ', ' + many(amount, ui.done ? 'completado' : 'pendiente')
    days.push({ d, cls, label, isToday, tabIndex: d === tabbable ? 0 : -1 })
  }
  return days
}

export function dailyProgress(reminders: Reminder[], date: string) {
  const selected = date || today()
  const items = reminders.filter((item) => item.date === selected)
  const total = items.length
  const done = items.filter((item) => item.done).length
  const pct = total ? Math.round((done / total) * 100) : 0
  const title = selected === today() ? 'Progreso de hoy' : 'Progreso del ' + brief(selected)
  const description = total
    ? done + ' de ' + many(total, 'recordatorio completado', 'recordatorios completados')
    : 'Sin recordatorios para este día'
  return { total, done, pct, title, description }
}

export function taskTiming(item: Reminder, showDate: boolean) {
  const { date, time, done, title } = item
  const current = today()
  const isToday = date === current
  const suffix = time ? ' · ' + time : ''
  const label = showDate || !isToday || done ? rel(date) + suffix : time || 'Sin hora'
  const accessibleLabel = label + ' · Cambiar vencimiento de ' + title + ' · ' + full(date) + suffix
  const notice = early(item) ? 'Aviso desde el ' + fmt(alertDate(item)) : ''
  return { isToday, late: !done && date < current, label, accessibleLabel, notice }
}
