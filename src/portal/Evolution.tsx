import { useState } from 'react'
import { useComparison, type Comparison } from './useComparison'
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Monitor,
  Smartphone,
  X,
  ZoomIn,
  ArrowLeftRight,
} from 'lucide-react'
import { versions, latest, scenes, image, demo, type Scene } from '../data/catalog'

function Picture({ src, alt, small = false }: { src: string; alt: string; small?: boolean }) {
  const [failed, setFailed] = useState(false)
  function handleError() {
    setFailed(true)
  }
  return failed ? (
    <span className="fallback" role="status">
      Sin captura
    </span>
  ) : (
    <img src={src} alt={alt} loading={small ? 'lazy' : 'eager'} onError={handleError} />
  )
}

function Arrows({ i, go, suffix = '' }: { i: number; go: (n: number) => void; suffix?: string }) {
  function previous() {
    go(i - 1)
  }

  function next() {
    go(i + 1)
  }
  return (
    <>
      <button
        className="square"
        disabled={i === 0}
        onClick={previous}
        aria-label={'Versión anterior' + suffix}
      >
        <ChevronLeft />
      </button>
      <button
        className="square"
        disabled={i === latest}
        onClick={next}
        aria-label={'Versión siguiente' + suffix}
      >
        <ChevronRight />
      </button>
    </>
  )
}

function OpenVersion({ i }: { i: number }) {
  return (
    <a
      className="open"
      target="_blank"
      rel="noopener"
      href={demo(i)}
      aria-label={'Abrir v' + versions[i].id + ' en otra pestaña'}
    >
      Abrir
      <ArrowUpRight size={16} />
    </a>
  )
}

function Screenshot({
  state,
  i,
  small = false,
}: {
  state: Comparison
  i: number
  small?: boolean
}) {
  const { device, scene, desc } = state
  return (
    <Picture
      key={image(i, scene, device)}
      src={image(i, scene, device)}
      alt={desc(i)}
      small={small}
    />
  )
}

function VersionPanel({ state, col }: { state: Comparison; col: number }) {
  const { pair, change, firstSelect, selectVersion, label, device, enlarge, desc, scene } = state
  const i = pair[col]
  function choose(index: number) {
    change(col, index)
  }
  const suffix = ' en el panel ' + (col + 1)
  return (
    <article className="panel flex flex-col">
      <div className="bar flex items-center gap-1">
        <select
          ref={col === 0 ? firstSelect : null}
          className="min-w-0 flex-1"
          aria-label={'Versión' + suffix}
          value={i}
          name={String(col)}
          onChange={selectVersion}
        >
          {versions.map((v, j) => (
            <option key={v.id} value={j}>
              {label(j)}
            </option>
          ))}
        </select>
        <Arrows i={i} go={choose} suffix={suffix} />
        <OpenVersion i={i} />
      </div>
      <button
        className={'shot ' + device}
        value={i}
        onClick={enlarge}
        aria-label={'Ampliar ' + desc(i)}
      >
        <Screenshot state={state} i={i} />
        <span className="enlarge">
          <ZoomIn size={16} />
          Ampliar
        </span>
      </button>
      <p className="note">{versions[i].notes[scene]}</p>
    </article>
  )
}

export function Evolution() {
  const state = useComparison()
  const {
    pair,
    scene,
    device,
    zoom,
    setZoom,
    modal,
    label,
    desc,
    other,
    selectScene,
    selectDesktop,
    selectMobile,
    enlarge,
    goToArchive,
    compare,
    handleClose,
    handleKey,
    handleBackdrop,
    showOther,
    close,
  } = state
  return (
    <>
      <div className="controls flex justify-between items-center flex-wrap gap-3">
        <div role="group" aria-label="Pantalla" className="scenes flex gap-6">
          {(Object.keys(scenes) as Scene[]).map((k) => (
            <button key={k} aria-pressed={scene === k} value={k} onClick={selectScene}>
              {scenes[k]}
            </button>
          ))}
        </div>
        <div className="seg" role="group" aria-label="Dispositivo">
          <button aria-pressed={device === 'pc'} onClick={selectDesktop}>
            <Monitor />
            Escritorio
          </button>
          <button aria-pressed={device === 'movil'} onClick={selectMobile}>
            <Smartphone />
            Móvil
          </button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2" aria-label="Comparador">
        {pair.map((_, col) => (
          <VersionPanel key={col} state={state} col={col} />
        ))}
      </div>
      <p className="sr-only" role="status">
        {desc(pair[0])} frente a {desc(pair[1])}
      </p>
      <div className="flex justify-between gap-4 mt-4 flex-wrap text-sm text-slate-600">
        <span>Pulsa una captura para ampliarla o abre el prototipo para probarlo.</span>
        <button className="link" onClick={goToArchive}>
          Ver las {versions.length} versiones <ArrowDown size={16} />
        </button>
      </div>
      <h2 className="mt-10" tabIndex={-1} id="archivo">
        Todas las versiones
      </h2>
      <div className="archive">
        {versions.map((v, i) => (
          <article key={v.id} className="entry">
            <button
              className="thumb"
              value={i}
              onClick={enlarge}
              aria-label={'Ampliar ' + label(i)}
            >
              <Screenshot state={state} i={i} small />
            </button>
            <div>
              <h3>{label(i)}</h3>
              <p>{v.summary}</p>
            </div>
            <div className="flex items-center justify-between gap-4">
              <button className="link" value={i} onClick={compare}>
                <ArrowLeftRight size={16} />
                Comparar con v{versions[i ? i - 1 : latest].id}
              </button>
              <OpenVersion i={i} />
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={modal}
        aria-labelledby="zoom-title"
        onClose={handleClose}
        onKeyDown={handleKey}
        onClick={handleBackdrop}
      >
        {zoom !== null && (
          <>
            <div className="bar flex gap-2 items-center flex-wrap">
              <strong id="zoom-title" className="mr-auto">
                {desc(zoom)}
              </strong>
              <Arrows i={zoom} go={setZoom} />
              <button className="link" onClick={showOther}>
                Ver v{versions[other].id}
              </button>
              <OpenVersion i={zoom} />
              <button autoFocus className="square" aria-label="Cerrar" onClick={close}>
                <X />
              </button>
            </div>
            <div className="large">
              <Screenshot state={state} i={zoom} />
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
