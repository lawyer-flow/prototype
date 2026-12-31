import type { Config } from './config'
import type { Database } from '../types/records'
import { labels, type Section, type Page, type Route } from '../types/navigation'
import { today, monthBy } from './format'

export function start(config: Config, page: Page = config.home): Route {
  return {
    page,
    stage: config.stage,
    id: '',
    q: '',
    filter: 'all',
    done: false,
    date: '',
    month: monthBy(today()),
    calendar: false,
    folded: [],
    step: 0,
    from: '',
    pos: 0,
    focus: '',
  }
}
export const sectionOf = (page: Page): Section =>
  page === 'client' ? 'clients' : page === 'case' ? 'cases' : page

export function available(route: Route, db: Database, config: Config) {
  if (route.stage !== config.stage || !config.sections.includes(sectionOf(route.page))) return false
  if (route.page === 'client') return db.clients.some((c) => c.id === route.id)
  if (route.page === 'case') return db.cases.some((e) => e.id === route.id)
  return true
}

export function parentTitle(page: Page) {
  return page === 'client'
    ? 'la ficha del cliente'
    : page === 'case'
      ? 'la ficha del expediente'
      : labels[page]
}

export function readRoute(config: Config): Route {
  const saved = history.state?.lf11
  return saved?.stage === config.stage && Array.isArray(saved.folded) ? saved : start(config)
}

export function storeRoute(route: Route, push = false) {
  try {
    history[push ? 'pushState' : 'replaceState']({ lf11: route }, '')
  } catch {
    // Browsers can throttle history updates during rapid typing.
  }
}

export function focusKey(el = document.activeElement) {
  if (!(el instanceof HTMLElement)) return ''
  if (el.id) return '#' + CSS.escape(el.id)
  const task = el.closest<HTMLElement>('.task')
  if (task && el.dataset.do === 'case')
    return '[data-row="' + CSS.escape(task.dataset.row || '') + '"] .context'
  return el.dataset.do
    ? '[data-do="' + el.dataset.do + '"][data-id="' + CSS.escape(el.dataset.id || '') + '"]'
    : ''
}

export function focusAt(selector: string, scroll = false) {
  const el =
    (selector && document.querySelector<HTMLElement>(selector)) || document.getElementById('title')
  el?.focus({ preventScroll: true })
  if (scroll) el?.scrollIntoView({ block: 'nearest' })
}

export function focusAfterRender(selector: string, scroll = false) {
  requestAnimationFrame(() => focusAt(selector, scroll))
}
