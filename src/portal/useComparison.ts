import {
  useRef,
  useState,
  useEffect,
  type ChangeEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react'
import { versions, latest, scenes, devices, type Scene, type Device } from '../data/catalog'

export function useComparison() {
  const [pair, setPair] = useState([0, latest])
  const [scene, setScene] = useState<Scene>('agenda')
  const [device, setDevice] = useState<Device>('pc')
  const [zoom, setZoom] = useState<number | null>(null)
  const modal = useRef<HTMLDialogElement>(null)
  const firstSelect = useRef<HTMLSelectElement>(null)
  useEffect(() => {
    if (zoom !== null && !modal.current?.open) modal.current?.showModal()
  }, [zoom])
  const label = (i: number) => 'V' + versions[i].id + ' · ' + versions[i].title
  const desc = (i: number) => scenes[scene] + ' · V' + versions[i].id + ' · ' + devices[device]
  const change = (col: number, i: number) =>
    setPair((prev) =>
      prev[1 - col] === i ? [...prev].reverse() : prev.map((n, j) => (j === col ? i : n)),
    )

  const other = zoom === pair[0] ? pair[1] : pair[0]

  function selectScene(event: MouseEvent<HTMLButtonElement>) {
    const scene = event.currentTarget.value
    if (Object.hasOwn(scenes, scene)) setScene(scene as Scene)
  }

  function selectDesktop() {
    setDevice('pc')
  }

  function selectMobile() {
    setDevice('movil')
  }

  function selectVersion(event: ChangeEvent<HTMLSelectElement>) {
    change(Number(event.currentTarget.name), Number(event.currentTarget.value))
  }

  function enlarge(event: MouseEvent<HTMLButtonElement>) {
    setZoom(Number(event.currentTarget.value))
  }

  function goToArchive() {
    const archive = document.getElementById('archivo')
    archive?.focus()
    archive?.scrollIntoView()
  }

  function compare(event: MouseEvent<HTMLButtonElement>) {
    const i = Number(event.currentTarget.value)
    setPair(i ? [i - 1, i] : [0, latest])
    firstSelect.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }

  function handleClose() {
    setZoom(null)
  }

  function handleKey(event: KeyboardEvent) {
    if (zoom === null) return
    if (event.key === 'ArrowRight') setZoom(Math.min(latest, zoom + 1))
    if (event.key === 'ArrowLeft') setZoom(Math.max(0, zoom - 1))
  }

  function handleBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) event.currentTarget.close()
  }

  function showOther() {
    setZoom(other)
  }

  function close() {
    modal.current?.close()
  }
  return {
    pair,
    scene,
    device,
    zoom,
    setZoom,
    modal,
    firstSelect,
    label,
    desc,
    change,
    other,
    selectScene,
    selectDesktop,
    selectMobile,
    selectVersion,
    enlarge,
    goToArchive,
    compare,
    handleClose,
    handleKey,
    handleBackdrop,
    showOther,
    close,
  }
}

export type Comparison = ReturnType<typeof useComparison>
