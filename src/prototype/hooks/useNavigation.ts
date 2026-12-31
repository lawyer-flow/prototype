import { useMemo, useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import type { Route, Page, Section } from '../types/navigation'
import type { Database } from '../types/records'
import type { Config } from '../services/config'
import {
  available,
  start,
  sectionOf,
  readRoute,
  storeRoute,
  focusAt,
  focusKey,
  parentTitle,
} from '../services/navigation'
import { transitionPage, sourceTitle, reduced, slideIndicator } from '../services/motion'
import type { useDialogs } from './useDialogs'

export function useNavigation(
  config: Config,
  db: Database,
  dialogs: ReturnType<typeof useDialogs>,
) {
  const [route, setRoute] = useState(() => readRoute(config))
  const ui = useMemo(
    () => (available(route, db, config) ? route : { ...start(config), step: route.step }),
    [route, db, config],
  )
  const remembered = useRef(new Map<Section, Route>())
  const pending = useRef<{
    previous: Route
    origin: ReturnType<typeof sourceTitle>
    back: boolean
    nav?: DOMRect
  } | null>(null)
  const section = sectionOf(ui.page)
  function update(patch: Partial<Route>) {
    setRoute({ ...ui, ...patch })
  }
  function reset() {
    remembered.current.clear()
    setRoute({ ...start(config), step: ui.step })
  }
  function remember() {
    const previous = { ...ui, focus: focusKey(), pos: window.scrollY }
    if (ui.page === section) remembered.current.set(section, { ...previous, calendar: false })
    return previous
  }
  function prepare(back: boolean) {
    const origin = sourceTitle(
      back
        ? document.getElementById('title')
        : document.activeElement?.closest('.row-title,.owner-link'),
    )
    pending.current = {
      previous: ui,
      origin,
      back,
      nav: document.querySelector('.nav[aria-current]')?.getBoundingClientRect(),
    }
  }
  function go(page: Page, id = '', restore = false) {
    if (restore && page === ui.page) {
      window.scrollTo({ top: 0, behavior: reduced() ? 'instant' : 'smooth' })
      return
    }
    prepare(false)
    storeRoute(remember())
    const saved = restore ? remembered.current.get(sectionOf(page)) : undefined
    const next = {
      ...(saved ?? start(config, page)),
      id,
      from: id ? parentTitle(ui.page) : '',
      step: ui.step + 1,
    }
    storeRoute(next, true)
    setRoute(next)
  }
  function back() {
    if (ui.from) history.back()
    else go(section)
  }
  const restoring = useRef(0)
  const pop = useEffectEvent(() => {
    const target = readRoute(config)
    if (restoring.current) {
      const steps = restoring.current
      restoring.current = 0
      dialogs.requestDiscard(() => history.go(steps))
      return
    }
    const steps = target.step - ui.step
    if (steps && dialogs.dirty) {
      restoring.current = steps
      history.go(-steps)
      return
    }
    dialogs.close()
    prepare(steps < 0)
    remember()
    setRoute(target)
  })
  useEffect(() => {
    const prev = history.scrollRestoration
    history.scrollRestoration = 'manual'
    const onPop = () => pop()
    window.addEventListener('popstate', onPop)
    return () => {
      window.removeEventListener('popstate', onPop)
      history.scrollRestoration = prev
    }
  }, [])
  useLayoutEffect(() => {
    storeRoute(ui)
    document.title = document.getElementById('title')?.textContent + ' · Lawyer Flow · Demo'
    const transition = pending.current
    if (!transition) return
    pending.current = null
    window.scrollTo(0, ui.pos)
    focusAt(ui.focus)
    slideIndicator(document.querySelector('.nav[aria-current]'), transition.nav)
    transitionPage(config.sections, ui, transition.previous, transition.origin, transition.back)
  }, [ui, config])
  return { ui, section, go, back, reset, update }
}
