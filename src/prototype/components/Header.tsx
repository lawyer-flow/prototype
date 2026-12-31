import type { MouseEvent } from 'react'
import { palettes } from '../../data/catalog'
import { useDemo } from '../hooks/useDemo'
import { labels, type Section } from '../types/navigation'
import { Icon, type Glyph } from './Icon'
import { Action } from './Controls'
import { Menu } from './Menu'
const paletteOptions = Object.entries(palettes).map(([value, label]) => ({
  value,
  label,
  swatch: value,
}))
const icons: Record<Section, Glyph> = { agenda: 'calendar', clients: 'users', cases: 'folder' }

function Tools() {
  const {
    config: { lab },
    theme: { dark, palette, choosePalette, toggleMode },
    dialogs,
    openSearch,
  } = useDemo()

  function handleDemo() {
    dialogs.open({ kind: 'demo' })
  }
  return (
    <>
      <Action
        act="find-all"
        onClick={openSearch}
        glyph="search"
        className="jump"
        label={
          'Buscar ' + (navigator.platform.includes('Mac') ? '⌘ K' : 'Ctrl K') + ' en el despacho'
        }
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k"
      >
        <span>Buscar</span> <kbd>{navigator.platform.includes('Mac') ? '⌘ K' : 'Ctrl K'}</kbd>
      </Action>
      {lab && (
        <Menu
          act="palette"
          label="Probar paletas"
          className="icon"
          glyph="palette"
          selected={palette}
          options={paletteOptions}
          onChoose={choosePalette}
        />
      )}
      <Action
        act="mode"
        onClick={toggleMode}
        label={dark ? 'Activar modo claro' : 'Activar modo oscuro'}
        glyph={dark ? 'sun' : 'moon'}
        className="icon"
      />
      <span className="divider" />
      <Action
        act="demo"
        onClick={handleDemo}
        className="workspace"
        title="Ver información de la demo"
      >
        <span className="building">
          <Icon name="panot" />
        </span>
        <span>
          Despacho <small>Demo local</small>
        </span>
        <span className="demo-small">Demo</span>
        <Icon name="down" />
      </Action>
    </>
  )
}

function Notice() {
  const {
    config: { stage, lab, sprint },
  } = useDemo()
  return (
    <>
      {window === parent && (
        <a
          href={
            lab
              ? 'evolucion.html#laboratorio'
              : sprint
                ? 'evolucion.html#sprints'
                : 'evolucion.html#evolucion'
          }
        >
          ← {lab ? 'Laboratorio' : sprint ? 'Sprints' : 'Archivo'}
        </a>
      )}{' '}
      <strong>{sprint ? 'Sprint ' + stage : 'Demo'} con datos ficticios.</strong> No introduzcas
      datos reales.
    </>
  )
}

function NavButton({ section }: { section: Section }) {
  const { nav } = useDemo()
  function handleClick() {
    nav.go(section, '', true)
  }
  return (
    <Action
      act="go"
      className="nav"
      glyph={icons[section]}
      targetId={section}
      aria-current={nav.section === section ? 'page' : undefined}
      onClick={handleClick}
    >
      {labels[section]}
    </Action>
  )
}

export function Header() {
  const { config, nav } = useDemo()
  function handleHome() {
    nav.go(config.home)
  }
  function skip(event: MouseEvent) {
    event.preventDefault()
    document.getElementById('title')?.focus()
  }
  return (
    <>
      <a className="skip" href="#title" onClick={skip}>
        Saltar al contenido
      </a>
      <header className="top">
        <div className="wrap top-inner">
          <Action
            className="brand"
            act="home"
            aria-label={'Lawyer Flow, ir a ' + labels[config.home]}
            onClick={handleHome}
          >
            <svg viewBox="0 0 38 38" aria-hidden="true" fill="currentColor" stroke="none">
              <path d="M3 10Q3 7.5 5.6 6.5L20 1v6L9 11.2V28l-6 2.3Z" opacity=".56" />
              <path d="M12 15q0-2.6 2.7-3.6L35 3.8v6.8l-16 6v4.6l13-4.9v6.8L19 28v6.3L12 37Z" />
            </svg>
            Lawyer Flow
          </Action>
          <nav id="nav" aria-label="Secciones">
            {config.sections.map((section) => (
              <NavButton key={section} section={section} />
            ))}
          </nav>
          <div className="tools" id="tools">
            <Tools />
          </div>
        </div>
      </header>
      <p id="notice" className="demo-notice">
        <Notice />
      </p>
    </>
  )
}
