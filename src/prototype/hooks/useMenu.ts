import { useState, useRef, useLayoutEffect, type KeyboardEvent } from 'react'
import { plain } from '../services/format'

function align(panel: HTMLElement, button: HTMLElement) {
  const r = button.getBoundingClientRect()
  const picker = button.classList.contains('picker')
  if (picker) panel.style.width = button.offsetWidth + 'px'
  const max = innerWidth - panel.offsetWidth - 8,
    h = panel.offsetHeight
  panel.style.left =
    Math.max(8, Math.min(max, picker ? r.left : r.right - panel.offsetWidth)) + 'px'
  panel.style.top =
    Math.max(
      8,
      Math.min(
        innerHeight - 8 - h,
        r.bottom + h + 12 > innerHeight && r.top > h + 8 ? r.top - h - 5 : r.bottom + 5,
      ),
    ) + 'px'
}

export function useMenu() {
  const [container, setContainer] = useState<HTMLElement | null>(null)
  const open = !!container
  const [query, setQuery] = useState('')
  const trigger = useRef<HTMLButtonElement>(null)
  const popup = useRef<HTMLDivElement>(null)
  function close() {
    setContainer(null)
    trigger.current?.focus({ preventScroll: true })
  }
  function toggle() {
    setQuery('')
    setContainer(open ? null : (trigger.current?.closest('dialog') ?? document.body))
  }
  function handleTrigger(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      toggle()
    }
  }
  function handleKeys(event: KeyboardEvent) {
    event.stopPropagation()
    const list = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('button.option')]
    const index = list.findIndex((button) => button === event.target)
    const input = event.target instanceof HTMLInputElement
    const key = event.key
    if (key === 'Tab' || key === 'Escape') {
      if (key === 'Escape') event.preventDefault()
      close()
      return
    }
    if (input && key === 'Enter') {
      event.preventDefault()
      list[0]?.click()
      return
    }
    let next
    if (key === 'ArrowDown') next = (index + 1) % list.length
    else if (key === 'ArrowUp') next = index <= 0 ? list.length - 1 : index - 1
    else if (!input && key === 'Home') next = 0
    else if (!input && key === 'End') next = list.length - 1
    else if (!input && key.length === 1 && key !== ' ')
      next = list.findIndex((b) => plain(b.textContent).startsWith(plain(key)))
    if (next !== undefined) {
      event.preventDefault()
      list[next]?.focus()
    }
  }
  useLayoutEffect(() => {
    const button = trigger.current,
      panel = popup.current
    if (!open || !button || !panel) return
    const position = () => align(panel, button)
    function outside(e: PointerEvent) {
      if (e.target instanceof Node && !button?.contains(e.target) && !panel?.contains(e.target))
        setContainer(null)
    }
    position()
    const first =
      panel.querySelector<HTMLElement>('input,[aria-checked=true]') ?? panel.querySelector('button')
    first?.focus({ preventScroll: true })
    if (first && first.offsetTop > panel.clientHeight - 45) panel.scrollTop = first.offsetTop - 70
    window.addEventListener('resize', position)
    window.addEventListener('scroll', position, true)
    document.addEventListener('pointerdown', outside)
    return () => {
      window.removeEventListener('resize', position)
      window.removeEventListener('scroll', position, true)
      document.removeEventListener('pointerdown', outside)
    }
  }, [open])
  useLayoutEffect(() => {
    if (open && popup.current && trigger.current) align(popup.current, trigger.current)
  }, [open, query])
  return {
    container,
    open,
    query,
    setQuery,
    trigger,
    popup,
    close,
    toggle,
    handleKeys,
    handleTrigger,
  }
}
