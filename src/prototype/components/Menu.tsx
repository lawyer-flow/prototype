import { createPortal } from 'react-dom'
import type { ChangeEvent, MouseEvent } from 'react'
import { useMenu } from '../hooks/useMenu'
import { matches } from '../services/format'
import { Action, type ActionProps } from './Controls'
import { Icon, type Glyph } from './Icon'
import { PHASES } from '../types/records'

export type Option = {
  value: string
  label: string
  glyph?: Glyph
  danger?: boolean
  swatch?: string
  phase?: number
}
export const statuses = PHASES.map((label, phase) => ({ value: label, label, phase }))
export const removeOption: Option = {
  value: 'delete',
  label: 'Eliminar',
  glyph: 'trash',
  danger: true,
}

type Props = ActionProps & {
  options: Option[]
  selected?: string
  onChoose: (value: string) => void
  searchable?: boolean
}

export function Menu({ options, selected, onChoose, searchable, ...button }: Props) {
  const {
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
  } = useMenu()
  const visible = options.filter((option) => matches(query, option.label))

  function handleSearch(event: ChangeEvent<HTMLInputElement>) {
    setQuery(event.currentTarget.value)
  }

  function handleChoose(event: MouseEvent<HTMLButtonElement>) {
    close()
    onChoose(event.currentTarget.value)
  }
  return (
    <>
      <Action
        {...button}
        ref={trigger}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={toggle}
        onKeyDown={handleTrigger}
      />
      {container &&
        createPortal(
          <div className="popover" ref={popup} onKeyDown={handleKeys}>
            {searchable && (
              <input
                className="find"
                aria-label="Buscar opción"
                placeholder="Buscar…"
                value={query}
                onChange={handleSearch}
              />
            )}
            <div role="menu" aria-label={button.label || 'Opciones'}>
              {visible.map(({ value, label, glyph, danger, swatch, phase }) => (
                <button
                  key={value}
                  type="button"
                  className={danger ? 'option late' : 'option'}
                  value={value}
                  role={selected === undefined ? 'menuitem' : 'menuitemradio'}
                  aria-checked={selected === undefined ? undefined : selected === value}
                  onClick={handleChoose}
                >
                  {glyph && <Icon name={glyph} />}
                  {swatch && (
                    <span
                      className="swatch"
                      style={{ background: 'var(--sample-' + swatch + ')' }}
                    />
                  )}
                  {phase !== undefined && (
                    <span className={'phase-icon s' + phase}>
                      {phase === 2 && <Icon name="check" />}
                    </span>
                  )}
                  {label}
                  {selected === value && <Icon name="check" cls="selected" />}
                </button>
              ))}
            </div>
            {!visible.length && <div className="no-match">Sin coincidencias</div>}
          </div>,
          container,
        )}
    </>
  )
}
