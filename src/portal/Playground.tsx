import { usePlayground } from './usePlayground'
import { ArrowUpRight, Sun, Moon } from 'lucide-react'
import { sprints, palettes, latest, versions } from '../data/catalog'

export function Playground({ lab }: { lab: boolean }) {
  const {
    historical,
    step,
    palette,
    dark,
    frame,
    mode,
    src,
    selectPalette,
    selectStep,
    lightMode,
    darkMode,
    showHistorical,
    showCurrent,
  } = usePlayground(lab)
  return (
    <section className="py-6">
      <div className="choices" role="group" aria-label={lab ? 'Paletas' : 'Sprints'}>
        {lab
          ? Object.entries(palettes).map(([k, name]) => (
              <button key={k} value={k} aria-pressed={palette === k} onClick={selectPalette}>
                <span style={{ background: 'var(--' + k + '-light-accent)' }} />
                {name}
              </button>
            ))
          : sprints.map(({ name }, i) => (
              <button key={name} value={i + 1} onClick={selectStep} aria-pressed={step === i + 1}>
                <b>{i + 1}</b>
                {name}
              </button>
            ))}
      </div>
      <div className="flex items-center justify-between gap-3 flex-wrap my-4">
        {lab ? (
          <div className="seg">
            <button onClick={lightMode} aria-pressed={!dark}>
              <Sun />
              Claro
            </button>
            <button onClick={darkMode} aria-pressed={dark}>
              <Moon />
              Oscuro
            </button>
          </div>
        ) : (
          <>
            <div className="seg" role="group" aria-label="Versión del sprint">
              <button aria-pressed={historical} onClick={showHistorical}>
                V10
              </button>
              <button aria-pressed={!historical} onClick={showCurrent}>
                V{versions[latest].id}
              </button>
            </div>
            <p className="text-sm sm:mr-auto" role="status">
              <strong>Sprint {step} · </strong>
              {sprints[step - 1].task}
            </p>
          </>
        )}
        <a
          className="link"
          href={lab ? src + '&palette=' + palette + '&mode=' + mode : src}
          target="_blank"
          rel="noopener"
        >
          Abrir en otra pestaña
          <ArrowUpRight size={17} />
        </a>
      </div>
      <iframe
        ref={frame}
        key={src}
        className="preview"
        title={lab ? 'Probar paletas' : 'Sprint ' + step}
        src={src}
      />
      {lab ? (
        <a className="link mt-4" href="archive/v10-paletas.html" target="_blank" rel="noopener">
          Laboratorio original de la v10 <ArrowUpRight size={16} />
        </a>
      ) : (
        <p className="mt-4 text-slate-600">Cada sprint guarda sus propios datos de prueba.</p>
      )}
    </section>
  )
}
