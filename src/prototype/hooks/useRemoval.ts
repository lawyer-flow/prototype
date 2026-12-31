import { useDemo } from './useDemo'
import type { Reminder, Phase, Case } from '../types/records'
import { updatePhases } from '../services/records'
import { focusAfterRender } from '../services/navigation'

type Removal = { kind: 'phase'; item: Phase; parent: Case } | { kind: 'reminder'; item: Reminder }

export function useRemoval() {
  const { db, data, dialogs } = useDemo()
  return function requestRemoval(target: Removal) {
    const reminder = target.kind === 'reminder'
    function perform() {
      const next =
        target.kind === 'reminder'
          ? { ...db, reminders: db.reminders.filter((r) => r.id !== target.item.id) }
          : updatePhases(
              db,
              target.parent,
              target.parent.phases.filter((p) => p.id !== target.item.id),
            )
      if (data.save(next, reminder ? 'Recordatorio eliminado' : 'Fase eliminada')) {
        dialogs.close()
        focusAfterRender(reminder ? '#title' : '[data-do=phase]')
      }
    }
    dialogs.confirm({
      title: reminder ? '¿Eliminar el recordatorio?' : '¿Eliminar la fase?',
      body: reminder ? target.item.title : target.item.name,
      yes: 'Eliminar',
      destructive: true,
      perform,
    })
  }
}
