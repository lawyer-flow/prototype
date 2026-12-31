import { useRef } from 'react'
import { animatePhase } from '../services/motion'
import { useRemoval } from './useRemoval'
import type { Case, Phase } from '../types/records'
import { PHASES } from '../types/records'
import { movePhase, upsert, updatePhases } from '../services/records'
import { useDemo } from './useDemo'

export function usePhase(parent: Case, item: Phase) {
  const { dialogs, db, data } = useDemo()
  const row = useRef<HTMLDivElement>(null)
  const index = parent.phases.indexOf(item)

  function save(phases: Phase[], message: string) {
    return data.save(updatePhases(db, parent, phases), message)
  }

  function handleStatus(value: string) {
    const status = PHASES.find((s) => s === value)
    if (!status || item.status === status) return
    const phases = upsert(parent.phases, { ...item, status })
    if (save(phases, 'Fase actualizada')) animatePhase(row.current)
  }
  const remove = useRemoval()

  function handleOption(value: string) {
    if (value === 'edit') dialogs.open({ kind: 'phase', parent, item })
    if (value === 'delete') remove({ kind: 'phase', parent, item })
    if (value === 'up' || value === 'down')
      save(movePhase(parent, item.id, value === 'up' ? -1 : 1), 'Orden actualizado')
  }
  return { row, index, handleStatus, handleOption }
}
