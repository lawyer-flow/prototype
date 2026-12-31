import type { Reminder } from '../types/records'
import { useDemo } from '../hooks/useDemo'
import { Icon } from './Icon'
import { Menu, removeOption, type Option } from './Menu'
import { Action } from './Controls'
import { taskTiming } from '../services/agenda'
import { useTask } from '../hooks/useTask'

export function Task({ item: reminder, compact = false }: { item: Reminder; compact?: boolean }) {
  const { person, ui } = useDemo(),
    actions = useTask(reminder),
    linkedCase = actions.linked,
    client = linkedCase ? person(linkedCase.client) : null
  const { late, isToday, label, accessibleLabel, notice } = taskTiming(
    reminder,
    compact || !!ui.date,
  )
  const options: Option[] = [
    { value: 'edit', label: 'Editar', glyph: 'edit' },
    { value: 'date', label: 'Cambiar fecha', glyph: 'calendar' },
    {
      value: 'toggle',
      label: reminder.done ? 'Reabrir' : 'Completar',
      glyph: reminder.done ? 'undo' : 'tick',
    },
    removeOption,
  ]
  return (
    <article
      onClick={actions.handleRow}
      data-row={reminder.id}
      className={'task ' + (compact ? 'compact ' : '') + (reminder.done ? 'complete' : '')}
    >
      <Action
        act="toggle"
        onClick={actions.toggle}
        targetId={reminder.id}
        className="check"
        label={(reminder.done ? 'Reabrir' : 'Completar') + ' · ' + reminder.title}
      >
        <span>
          <Icon name="check" />
        </span>
      </Action>
      <div className="task-info">
        <Action
          act="rem"
          onClick={actions.edit}
          className="task-name"
          targetId={reminder.id}
          label={'Editar · ' + reminder.title}
        >
          {reminder.title}
        </Action>
        {!compact &&
          (linkedCase && client ? (
            <Action
              act="case"
              onClick={actions.openCase}
              className="context"
              glyph="folder"
              targetId={linkedCase.id}
              label={'Abrir ' + linkedCase.ref + ' · ' + client.name + ' · ' + linkedCase.title}
            >
              {client.name}
              <span className="middot"> · </span>
              {linkedCase.title}
            </Action>
          ) : (
            <span className="context muted">Sin expediente</span>
          ))}
      </div>
      <div className="date-wrap">
        <Action
          act="reschedule"
          onClick={actions.reschedule}
          targetId={reminder.id}
          className={'due' + (late ? ' late' : '')}
          glyph={isToday ? 'clock' : 'calendar'}
          label={accessibleLabel}
        >
          {label}
        </Action>
        {notice && (
          <span className="advance" title={notice}>
            <Icon name="bell" />
            Aviso activo
          </span>
        )}
      </div>
      <Menu
        act="options"
        className="icon more"
        targetId={reminder.id}
        data-kind="task"
        glyph="more"
        label={'Más opciones de ' + reminder.title}
        onChoose={actions.handleOption}
        options={options}
      />
    </article>
  )
}
