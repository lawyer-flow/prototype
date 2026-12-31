import type { ReactNode, ComponentProps, ChangeEvent, MouseEvent } from 'react'
import { Icon, type Glyph } from './Icon'
import { useDemo } from '../hooks/useDemo'
import { motion } from '../services/motion'

export type ActionProps = ComponentProps<'button'> & {
  act: string
  targetId?: string
  glyph?: Glyph
  label?: string
}

export function Action({
  act,
  targetId = '',
  glyph,
  label,
  children,
  className = 'btn',
  ...rest
}: ActionProps) {
  return (
    <button
      type="button"
      className={className}
      data-do={act}
      data-id={targetId}
      title={label}
      aria-label={label}
      {...rest}
    >
      {glyph && <Icon name={glyph} />}
      {children}
    </button>
  )
}

export function Create({
  act,
  name,
  compact,
}: {
  compact?: boolean
  act: 'new-client' | 'new-case' | 'rem'
  name: string
}) {
  const { dialogs, newCase } = useDemo()

  function handleCreate() {
    if (act === 'new-case') newCase()
    else dialogs.open({ kind: act === 'rem' ? 'reminder' : 'client' })
  }
  return (
    <Action
      onClick={handleCreate}
      act={act}
      className={compact ? 'btn small' : 'btn primary create'}
      glyph="plus"
      aria-label={name}
    >
      <span>{name}</span>
    </Action>
  )
}

export function Title({ name, sub, action }: { name: string; sub?: ReactNode; action: ReactNode }) {
  return (
    <div className="page-head">
      <div className="page-id">
        <h1 id="title" tabIndex={-1}>
          {name}
        </h1>
        {sub && <div className="subtitle">{sub}</div>}
      </div>
      {action}
    </div>
  )
}

export function Empty({
  title,
  body,
  children,
}: {
  title: string
  body?: string
  children?: ReactNode
}) {
  return (
    <div className="blank">
      <strong>{title}</strong>
      {body && <p>{body}</p>}
      {children}
    </div>
  )
}

export function Progress({ n, total, label }: { n: number; total: number; label: string }) {
  return (
    <div
      className="meter"
      role="progressbar"
      aria-label={label}
      aria-valuenow={n}
      aria-valuemin={0}
      aria-valuemax={total || 1}
      aria-valuetext={n + ' de ' + total}
    >
      <span style={{ width: (total ? (100 * n) / total : 0) + '%' }} />
    </div>
  )
}

export function Search({ placeholder }: { placeholder: string }) {
  const { ui, nav, clear } = useDemo()

  function handleQuery(event: ChangeEvent<HTMLInputElement>) {
    nav.update({ q: event.currentTarget.value, folded: [] })
  }
  return (
    <div className="search">
      <Icon name="search" />
      <input
        key={ui.page}
        type="text"
        inputMode="search"
        id="query"
        autoComplete="off"
        placeholder={placeholder}
        aria-label={placeholder}
        value={ui.q}
        onChange={handleQuery}
      />
      <kbd hidden={!!ui.q}>/</kbd>
      <Action
        onClick={clear}
        act="clear"
        className="icon"
        label="Borrar búsqueda"
        glyph="close"
        hidden={!ui.q}
      />
    </div>
  )
}

export function Filters({
  options,
  value,
  act,
  label,
}: {
  options: [string, string, number][]
  value: string
  act: 'agenda' | 'filter'
  label: string
}) {
  const { nav } = useDemo()

  function handleFilter(event: MouseEvent<HTMLButtonElement>) {
    const value = event.currentTarget.value
    if (act === 'agenda') nav.update({ done: value === 'done', folded: [] })
    else if (value === 'all' || value === 'active' || value === 'inactive')
      nav.update({ filter: value })
    motion(document.getElementById('results'), [
      { opacity: 0.5, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'none' },
    ])
  }
  return (
    <div className="tabs" role="group" aria-label={label}>
      {options.map(([id, text, count]) => (
        <Action
          key={id}
          value={id}
          onClick={handleFilter}
          act={act}
          className="tab"
          targetId={id}
          aria-pressed={id === value}
        >
          {text}
          <span className="count">{count}</span>
        </Action>
      ))}
    </div>
  )
}
