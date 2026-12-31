import type { Reminder } from '../types/records'
import { useDemo } from '../hooks/useDemo'
import { Icon } from './Icon'
import type { Glyph } from './Icon'
import { Action, Empty, Create } from './Controls'
import { Task } from './Task'
import { reminderGroups } from '../services/agenda'

function Group({
  title,
  glyph,
  cls,
  items,
}: {
  title: string
  glyph: Glyph
  cls: string
  items: Reminder[]
}) {
  const { ui, nav } = useDemo()
  if (!items.length) return null
  const folded = ui.folded.includes(glyph)

  function handleFold() {
    nav.update({ folded: folded ? ui.folded.filter((id) => id !== glyph) : [...ui.folded, glyph] })
  }
  return (
    <section className="group" data-group={glyph}>
      <h2 data-row={'heading-' + glyph} className={'group-head ' + cls}>
        <Action
          act="fold"
          onClick={handleFold}
          targetId={glyph}
          className="fold"
          aria-expanded={!folded}
          aria-controls={'group-' + glyph}
          glyph={glyph}
        >
          {title}
          <span>{items.length}</span>
          <Icon name="down" cls="chev" />
        </Action>
      </h2>
      <div className="fold-body" id={'group-' + glyph} inert={folded}>
        <div>
          {items.map((reminder) => (
            <Task item={reminder} key={reminder.id} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function Rows({ list }: { list: Reminder[] }) {
  const { ui, resetFilters } = useDemo()
  if (!list.length) {
    if (ui.q || ui.date)
      return (
        <Empty
          title="Sin coincidencias"
          body={
            'No hay recordatorios ' +
            (ui.done ? 'completados' : 'pendientes') +
            ' con estos filtros.'
          }
        >
          <Action act="reset-filter" onClick={resetFilters} className="btn small">
            Ver todos
          </Action>
        </Empty>
      )
    return ui.done ? (
      <Empty
        title="Aún no hay recordatorios completados"
        body="Aquí podrás consultar y reabrir los que completes."
      />
    ) : (
      <Empty title="Todo al día" body="No hay acciones pendientes.">
        <Create act="rem" name="Nuevo recordatorio" compact />
      </Empty>
    )
  }
  return reminderGroups(list, ui.done).map((group) => <Group key={group.glyph} {...group} />)
}
