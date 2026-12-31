import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { usePortalTheme } from './portal/usePortalTheme'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { Evolution } from './portal/Evolution'
import { Playground } from './portal/Playground'
import { versions, latest } from './data/catalog'
import './portal.css'
const sections = { evolucion: 'Evolución', sprints: 'Sprints', laboratorio: 'Laboratorio' }
function current() {
  const k = location.hash.slice(1)
  return Object.hasOwn(sections, k) ? (k as keyof typeof sections) : 'evolucion'
}
function Portal() {
  const { dark, toggleTheme } = usePortalTheme()
  const themeLabel = dark ? 'Activar modo claro' : 'Activar modo oscuro'
  const [page, setPage] = useState(current)
  useEffect(() => {
    const change = () => {
      setPage(current())
      window.scrollTo(0, 0)
      document.querySelector('main')?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  const title = {
    evolucion: 'Evolución del diseño',
    sprints: 'El prototipo por sprints',
    laboratorio: 'Laboratorio de color',
  }[page]
  useEffect(() => {
    document.title = title + ' · Lawyer Flow'
  }, [title])
  return (
    <>
      <header>
        <div className="wrap flex items-center justify-between flex-wrap gap-x-6">
          <a href="#evolucion" className="brand flex items-center gap-2">
            <img width="32" height="32" src="assets/mark.png" alt="" />
            Lawyer Flow
          </a>
          <nav className="flex items-center gap-8" aria-label="Prototipos">
            {Object.entries(sections).map(([id, label]) => (
              <a key={id} href={'#' + id} aria-current={page === id ? 'page' : undefined}>
                {label}
              </a>
            ))}
          </nav>
          <div className="portal-actions ml-auto flex items-center gap-3">
            <button
              type="button"
              className="square"
              onClick={toggleTheme}
              title={themeLabel}
              aria-label={themeLabel}
            >
              {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </button>
            <a href="demo.html" className="primary">
              Probar v{versions[latest].id}
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </header>
      <main tabIndex={-1}>
        <div className="banner">
          <div className="wrap relative">
            <img src="assets/sky_blue.png" alt="" />
            <div className="relative">
              <p>Archivo de prototipos</p>
              <h1>{title}</h1>
            </div>
          </div>
        </div>
        <div className="wrap">
          {page === 'evolucion' ? (
            <Evolution />
          ) : (
            <Playground key={page} lab={page === 'laboratorio'} />
          )}
        </div>
      </main>
      <footer className="wrap flex flex-wrap justify-between gap-2">
        <span>Lawyer Flow · Prototipos de diseño asistidos por IA</span>
        <span>Solo datos ficticios. Los cambios se guardan en este navegador.</span>
      </footer>
    </>
  )
}
createRoot(document.getElementById('root')!).render(<Portal />)
