import type { Reminder } from '../types/records'
export const plain = (s: unknown) =>
  String(s ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
export const same = (a: string, b: string) => plain(a) === plain(b)
export const matches = (q: string, ...fields: unknown[]) => {
  const text = plain(fields.join(' '))
  return plain(q)
    .split(/\s+/)
    .every((word) => text.includes(word))
}
export const uid = () =>
  crypto.randomUUID?.() ||
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
    b.toString(16).padStart(2, '0'),
  ).join('')
export const cap = (s: string) => s[0].toLocaleUpperCase('es') + s.slice(1)
export const many = (n: number, s: string, p = s + 's') => n + ' ' + (n === 1 ? s : p)
export const nowFormat = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Madrid',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})
export const today = () => nowFormat.format(new Date())
export const asDate = (d: string) => new Date(d + 'T12:00:00Z')
export const iso = (d: Date) => d.toISOString().slice(0, 10)

export function shift(d: string, n: number) {
  const t = asDate(d)
  t.setUTCDate(t.getUTCDate() + Number(n))
  return iso(t)
}
export const day = (n: number) => shift(today(), n)

export function monthBy(d: string, n = 0) {
  const a = asDate(d.slice(0, 7) + '-01')
  a.setUTCMonth(a.getUTCMonth() + n)
  return iso(a)
}
export const fmt = (
  d: string,
  opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' },
) =>
  asDate(d)
    .toLocaleDateString('es-ES', { timeZone: 'UTC', ...opts })
    .replace(/\./g, '')
export const full = (d: string) =>
  cap(fmt(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))
export const brief = (d: string) =>
  fmt(d, {
    day: 'numeric',
    month: 'short',
    year: d.slice(0, 4) !== today().slice(0, 4) ? 'numeric' : undefined,
  })
export const rel = (d: string) =>
  d === today() ? 'Hoy' : d === day(1) ? 'Mañana' : d === day(-1) ? 'Ayer' : brief(d)
export const validDate = (d: string) =>
  /^\d{4}-\d\d-\d\d$/.test(d) &&
  Number.isFinite(+asDate(d)) &&
  iso(asDate(d)) === d &&
  d >= '1000-01-01' &&
  d <= '9999-12-31'

export const sortDue = (a: Reminder, b: Reminder) =>
  (a.date + (a.time || '99:99')).localeCompare(b.date + (b.time || '99:99'))
export const alertDate = (r: Pick<Reminder, 'notice' | 'date'>) => shift(r.date, -r.notice)
export const early = (r: Reminder) => !r.done && r.date > today() && alertDate(r) <= today()
