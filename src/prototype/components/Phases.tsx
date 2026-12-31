import type { Case } from '../types/records'
import { useDemo } from '../hooks/useDemo'
import { phaseSummary } from '../services/records'
import { PhaseRow } from './PhaseRow'
import { Block } from './DetailBlocks'
import { Action, Empty, Progress } from './Controls'

export function Phases({ item: matter }: { item: Case }) {
  const { n } = phaseSummary(matter)
  const { dialogs } = useDemo()

  function addPhase() {
    dialogs.open({ kind: 'phase', parent: matter })
  }
  return (
    <Block
      title="Fases"
      glyph="phases"
      action={
        !matter.closedOn && (
          <Action act="phase" onClick={addPhase} glyph="plus" className="text-btn">
            Añadir fase
          </Action>
        )
      }
    >
      {matter.phases.length ? (
        <>
          <div className="phase-progress">
            <span>
              {n} de {matter.phases.length} fases completadas
            </span>
            <Progress n={n} total={matter.phases.length} label="Progreso del expediente" />
          </div>
          {matter.phases.map((phase) => (
            <PhaseRow key={phase.id} item={phase} parent={matter} />
          ))}
        </>
      ) : (
        <Empty
          title="Sin fases"
          body={matter.closedOn ? '' : 'Añade los pasos necesarios para este asunto.'}
        />
      )}
    </Block>
  )
}
