import type { Route } from '../types/navigation'
const $ = (selector: string) => document.querySelector<HTMLElement>(selector)
const $$ = (selector: string) => document.querySelectorAll<HTMLElement>(selector)
export const reduced = () =>
  !Element.prototype.animate || matchMedia('(prefers-reduced-motion: reduce)').matches
// Paso a una ficha. Capturar únicamente la geometría del texto de origen.

function sourceTitle(el: Element | null | undefined) {
  if (!el || reduced()) return null
  const r = el.getBoundingClientRect()
  if (!r.width || r.top > innerHeight || r.bottom < 0) return null
  return { x: r.x, y: r.y, size: parseFloat(getComputedStyle(el).fontSize), label: el.textContent }
}

function transitionPage(
  sections: string[],
  ui: Route,
  previous: Route,
  anchor: ReturnType<typeof sourceTitle>,
  back = false,
) {
  if (reduced()) return
  const index = (p: string) => sections.indexOf(p)
  const title = $('#title')
  if (!title) return
  const inside = !!ui.id
  const target = back && ui.focus ? $(ui.focus) : title
  const matched = anchor && target && target.textContent === anchor.label
  const direction = back ? -1 : inside ? 1 : Math.sign(index(ui.page) - index(previous.page)) || 1
  if (matched && !back) {
    const r = title.getBoundingClientRect()
    const dy = Math.max(-86, Math.min(126, anchor.y - r.y)),
      dx = Math.max(-66, Math.min(66, anchor.x - r.x))
    title.style.transformOrigin = '0 0'
    motion(
      title,
      [
        {
          transform:
            'translate(' +
            dx +
            'px,' +
            dy +
            'px) scale(' +
            Math.max(0.63, anchor.size / parseFloat(getComputedStyle(title).fontSize)) +
            ')',
          opacity: 0.68,
        },
        { transform: 'none', opacity: 1 },
      ],
      288,
    )
  } else {
    motion(
      title,
      [
        { opacity: 0.3, transform: 'translateX(' + direction * 14 + 'px)' },
        { opacity: 1, transform: 'none' },
      ],
      210,
    )
    if (back && matched)
      motion(
        target,
        [
          { color: 'var(--action)', transform: 'translateY(-5px)' },
          { color: 'var(--action)', offset: 0.62 },
          { transform: 'none', color: 'var(--text)' },
        ],
        460,
      )
  }
  for (const node of $$('.back,.subtitle,.page-head>.btn,.list,.stack>.block,.aside')) {
    const y = inside && !back ? 13 : back ? -5 : 6
    motion(
      node,
      [
        { opacity: 0.18, transform: 'translate(' + direction * 8 + 'px,' + y + 'px)' },
        { opacity: 1, transform: 'none' },
      ],
      node.matches('.block,.aside') ? 295 : 235,
    )
  }
  if (inside)
    $$('.meter span').forEach((el) =>
      motion(el, [{ transform: 'scaleX(.18)' }, { transform: 'scaleX(1)' }], 380),
    )
}

function animateProgress(old?: string) {
  const panel = $('.day-panel')
  if (!panel || reduced() || old == null || old === panel.dataset.percent) return
  const before = +old,
    after = Number(panel.dataset.percent)
  motion(
    $('.day-head strong'),
    [
      { opacity: 0.4, transform: 'translateY(' + (before < after ? '7' : '-7') + 'px)' },
      { opacity: 1, transform: 'none' },
    ],
    260,
  )
  const lights = $('.lit')
  if (lights)
    motion(
      lights,
      [
        { clipPath: 'inset(0 ' + (100 - before) + '% 0 0)' },
        { clipPath: 'inset(0 ' + (100 - after) + '% 0 0)' },
      ],
      600,
    )
  if (after === 100) {
    motion(
      $('.sky .sun'),
      [
        { transform: 'translateY(4px)' },
        { transform: 'translateY(-3px)', offset: 0.6 },
        { transform: 'none' },
      ],
      600,
    )
  }
}

function motion(el: Element | null, frames: Keyframe[], duration = 180) {
  if (el && !reduced()) el.animate(frames, { duration, easing: 'cubic-bezier(.18,.75,.22,1)' })
}

function slideIndicator(el: Element | null, previous: DOMRect | undefined) {
  if (!el || !previous || reduced()) return
  const box = el.getBoundingClientRect(),
    delta = previous.left - box.left
  if (!box.width || Math.abs(delta) < 1 || Math.abs(previous.top - box.top) > 8) return
  try {
    el.animate(
      [
        { transform: 'translateX(' + delta + 'px) scaleX(' + previous.width / box.width + ')' },
        { transform: 'translateX(0) scaleX(1)' },
      ],
      { pseudoElement: '::after', duration: 245, easing: 'cubic-bezier(.2,.8,.2,1)' },
    )
  } catch {
    /* La pestaña activa se identifica igualmente sin animación. */
  }
}
export { motion, sourceTitle, transitionPage, animateProgress, slideIndicator }

// React removes the row on commit. Only an inert visual copy survives the click.
export function animateTaskExit(row: HTMLElement | null) {
  if (!row || reduced()) return
  const copy = row.cloneNode(true)
  if (!(copy instanceof HTMLElement)) return
  const { top, left, width, height } = row.getBoundingClientRect()
  copy.inert = true
  copy.setAttribute('aria-hidden', 'true')
  copy.removeAttribute('data-row')
  copy.classList.add('leaving')
  copy.querySelectorAll('[data-do]').forEach((button) => button.removeAttribute('data-do'))
  Object.assign(copy.style, {
    top: top + 'px',
    left: left + 'px',
    width: width + 'px',
    height: height + 'px',
  })
  document.body.append(copy)
  const animation = copy.animate(
    [
      { opacity: 1, offset: 0 },
      { opacity: 1, offset: 0.46 },
      { opacity: 0, transform: 'translateY(-5px)' },
    ],
    { duration: 245, easing: 'ease-out' },
  )
  const remove = () => copy.remove()
  animation.onfinish = remove
  animation.oncancel = remove
}

export function animatePhase(row: HTMLElement | null) {
  if (!row) return
  motion(
    row.querySelector('.phase-icon'),
    [
      { transform: 'scale(.64)' },
      { transform: 'scale(1.16)', offset: 0.56 },
      { transform: 'scale(1)' },
    ],
    275,
  )
  motion(
    row.querySelector('.status'),
    [
      { opacity: 0.44, transform: 'translateY(4px)' },
      { opacity: 1, transform: 'none' },
    ],
    210,
  )
}

export function animateTheme(dark: boolean) {
  motion(
    $('.sky .sun'),
    [
      { transform: 'translateY(12px)', opacity: 0 },
      { transform: 'translateY(-1px)', offset: 0.75, opacity: 1 },
      { transform: 'none' },
    ],
    390,
  )
  if (dark) motion($('.sky .stars'), [{ opacity: 0 }, { opacity: 1 }], 540)
  motion($('[data-do=mode] svg'), [
    { transform: 'rotate(-45deg)', opacity: 0.3 },
    { transform: 'none', opacity: 1 },
  ])
}
