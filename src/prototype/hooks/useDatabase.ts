import { useEffect, useState } from 'react'
import { saveDatabase, storageMessages, type Stored } from '../services/storage'
import type { Database } from '../types/records'

type Feedback = { message: string; undo?: Database; error?: boolean }

export function useDatabase(key: string, initial: Stored) {
  const [record, setRecord] = useState(initial)
  const [toast, setToast] = useState<Feedback | null>(null)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key === key || event.key === null)
        setRecord((current) => ({ ...current, status: 'stale' }))
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [key])
  useEffect(() => {
    if (!toast || paused) return
    const timer = setTimeout(() => setToast(null), toast.undo ? 8500 : 4200)
    return () => clearTimeout(timer)
  }, [toast, paused])
  function save(db: Database, message: string, mode: 'normal' | 'undo' | 'reset' = 'normal') {
    setPaused(false)
    try {
      const next = saveDatabase(key, record, db, mode === 'reset')
      setRecord(next)
      if (next.status === 'stale') throw new Error(storageMessages.stale)
      setToast({ message, undo: mode === 'normal' ? record.db : undefined })
      return true
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : 'No se pudo guardar.',
        error: true,
      })
      return false
    }
  }
  function undo() {
    if (toast?.undo) save(toast.undo, 'Cambio deshecho', 'undo')
  }
  function dismiss() {
    setToast(null)
  }
  return {
    db: record.db,
    notice: storageMessages[record.status],
    save,
    toast,
    undo,
    dismiss,
    setPaused,
  }
}
