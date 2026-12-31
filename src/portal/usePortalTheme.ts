import { useLayoutEffect, useState } from 'react'

const key = 'lawyer-flow.portal.theme'

function initialTheme() {
  try {
    const saved = localStorage.getItem(key)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // The portal also works without persistent storage.
  }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function usePortalTheme() {
  const [theme, setTheme] = useState(initialTheme)
  useLayoutEffect(() => {
    document.documentElement.dataset.portalTheme = theme
  }, [theme])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem(key, next)
    } catch {
      // Keep the selection for the current session.
    }
  }

  return { dark: theme === 'dark', toggleTheme }
}
