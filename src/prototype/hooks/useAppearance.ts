import { useLayoutEffect, useEffect, useState } from 'react'
import type { Config } from '../services/config'
import { palettes } from '../../data/catalog'
import { animateTheme } from '../services/motion'

type Palette = keyof typeof palettes

type Theme = { palette: Palette; mode: 'light' | 'dark' }

function validPalette(value: unknown): value is Palette {
  return typeof value === 'string' && Object.hasOwn(palettes, value)
}

function validMode(value: unknown): value is Theme['mode'] {
  return value === 'light' || value === 'dark'
}

function readTheme(lab: boolean, key: string): Theme {
  let saved: Partial<Theme> = {}
  try {
    saved = JSON.parse(localStorage.getItem(key) ?? '{}') ?? {}
  } catch {
    /* Storage is optional. */
  }
  const params = new URLSearchParams(location.search)
  const palette = params.get('palette') ?? saved.palette
  const mode = (lab && params.get('mode')) || saved.mode
  return {
    palette: lab && validPalette(palette) ? palette : 'azul',
    mode: validMode(mode)
      ? mode
      : matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light',
  }
}

export function useAppearance({ lab, stage }: Config) {
  const key = 'lf11.style.' + (lab ? 'yes' : 'no')
  const [theme, setTheme] = useState(() => readTheme(lab, key))
  useLayoutEffect(() => {
    Object.assign(document.documentElement.dataset, { ...theme, stage, lab: lab ? 'yes' : 'no' })
    if (lab && parent !== window) parent.postMessage({ type: 'theme', ...theme }, location.origin)
    try {
      localStorage.setItem(key, JSON.stringify(theme))
    } catch {
      /* Keep the in-memory theme. */
    }
  }, [theme, lab, key, stage])
  useEffect(() => {
    if (!lab) return
    function receive({ source, origin, data }: MessageEvent) {
      if (
        source === parent &&
        origin === location.origin &&
        data?.type === 'appearance' &&
        validPalette(data.palette) &&
        validMode(data.mode)
      )
        setTheme({ mode: data.mode, palette: data.palette })
    }
    window.addEventListener('message', receive)
    return () => window.removeEventListener('message', receive)
  }, [lab])
  function choosePalette(palette: string) {
    if (validPalette(palette)) setTheme({ ...theme, palette })
  }
  function toggleMode() {
    setTheme({ ...theme, mode: theme.mode === 'dark' ? 'light' : 'dark' })
    animateTheme(theme.mode === 'light')
  }
  return { dark: theme.mode === 'dark', palette: theme.palette, choosePalette, toggleMode }
}
