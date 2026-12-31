import { usePhase } from '../hooks/usePhase'
import { PHASES, type Phase, type Case } from '../types/records'
import { Menu, removeOption, statuses, type Option } from './Menu'
import { Icon } from './Icon'

export function PhaseRow({ parent, item }: { parent: Case; item: Phase }) {
  const { row, index, handleStatus, handleOption } = usePhase(parent, item)
  const cls = ' s' + PHASES.indexOf(item.status)
  const options: Option[] = [{ value: 'edit', label: 'Editar fase', glyph: 'edit' }]
  if (index > 0) options.push({ value: 'up', label: 'Subir', glyph: 'up' })
  if (index < parent.phases.length - 1)
    options.push({ value: 'down', label: 'Bajar', glyph: 'move' })
  options.push(removeOption)
  return (
    <div ref={row} className="phase" data-row={item.id}>
      <span aria-hidden="true" className={'phase-icon' + cls}>
        {item.status === 'Hecha' && <Icon name="check" />}
      </span>
      <span className="phase-name">{item.name}</span>
      {parent.closedOn ? (
        <span className="muted">{item.status}</span>
      ) : (
        <>
          <Menu
            act="status"
            label={'Estado de ' + item.name + ' · ' + item.status}
            className={'status' + cls}
            targetId={item.id}
            options={statuses}
            selected={item.status}
            onChoose={handleStatus}
          >
            {item.status}
            <Icon name="down" />
          </Menu>
          <Menu
            act="options"
            label={'Más opciones de ' + item.name}
            glyph="more"
            targetId={item.id}
            className="icon more"
            data-kind="phase"
            options={options}
            onChoose={handleOption}
          />
        </>
      )}
    </div>
  )
}
