import { useState, useRef, useEffect, type MouseEvent } from 'react'
import { palettes } from '../data/catalog'

export function usePlayground(lab: boolean) {
  const [historical, setHistorical] = useState(false)
  const [step, setStep] = useState(1)
  const [palette, setPalette] = useState('azul')
  const [dark, setDark] = useState(false)
  const frame = useRef<HTMLIFrameElement>(null)
  const mode = dark ? 'dark' : 'light'
  const target = historical ? 'archive/v10.html' : 'demo.html'
  const src = lab ? 'demo.html?lab' : target + '#sprint=' + step
  function update(p: string, d: boolean) {
    setPalette(p)
    setDark(d)
    frame.current?.contentWindow?.postMessage(
      { type: 'appearance', mode: d ? 'dark' : 'light', palette: p },
      location.origin,
    )
  }
  useEffect(() => {
    if (!lab) return
    function sync(e: MessageEvent) {
      if (
        e.origin === location.origin &&
        e.source === frame.current?.contentWindow &&
        e.data?.type === 'theme' &&
        Object.hasOwn(palettes, e.data.palette)
      ) {
        setDark(e.data.mode === 'dark')
        setPalette(e.data.palette)
      }
    }
    window.addEventListener('message', sync)
    return () => window.removeEventListener('message', sync)
  }, [lab])

  function selectPalette(event: MouseEvent<HTMLButtonElement>) {
    update(event.currentTarget.value, dark)
  }

  function selectStep(event: MouseEvent<HTMLButtonElement>) {
    setStep(Number(event.currentTarget.value))
  }

  function lightMode() {
    update(palette, false)
  }

  function darkMode() {
    update(palette, true)
  }

  function showHistorical() {
    setHistorical(true)
  }

  function showCurrent() {
    setHistorical(false)
  }
  return {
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
  }
}
