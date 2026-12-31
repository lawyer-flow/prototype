import { useDemo } from '../hooks/useDemo'
import { Action, Title, Create, Filters, Search } from '../components/Controls'
import { Icon } from '../components/Icon'
import { Calendar, DailyProgress } from '../components/Calendar'
import { Rows } from '../components/ReminderGroups'
import { full, many } from '../services/format'
import { agendaItems } from '../services/agenda'
import { focusAfterRender } from '../services/navigation'

export function Agenda() {
  const { ui, db, nav, date } = useDemo()
  const { filtered, list, pending, done } = agendaItems(db, ui)

  function toggleCalendar() {
    nav.update({ calendar: !ui.calendar })
    if (!ui.calendar) focusAfterRender('.day[tabindex="0"]', true)
  }

  function clearDate() {
    nav.update({ date: '', folded: [] })
    focusAfterRender('.tab[aria-pressed=true]')
  }
  return (
    <>
      <Title
        name="Recordatorios"
        sub={full(date)}
        action={<Create act="rem" name="Nuevo recordatorio" />}
      />
      <div className={'agenda-layout ' + (ui.calendar ? 'show-cal' : '')}>
        <section className="panel list">
          <div className="toolbar">
            <Filters
              options={[
                ['pending', 'Pendientes', pending],
                ['done', 'Completados', done],
              ]}
              value={ui.done ? 'done' : 'pending'}
              act="agenda"
              label="Estado de los recordatorios"
            />
            <Action
              act="calendar"
              onClick={toggleCalendar}
              glyph="calendar"
              className="icon mobile-cal"
              label="Mostrar u ocultar calendario"
              aria-expanded={ui.calendar}
              aria-controls="calendar"
            />
            <Search placeholder="Buscar recordatorio" />
          </div>
          <div id="results">
            {ui.date && (
              <div className="selected-day">
                <Icon name="calendar" />
                {full(ui.date)}
                <Action
                  act="no-date"
                  onClick={clearDate}
                  label="Quitar filtro de fecha"
                  glyph="close"
                  className="icon"
                />
              </div>
            )}
            <span role="status" className="sr">
              {ui.date && full(ui.date) + ' · '}
              {many(list.length, 'resultado')}
            </span>
            <Rows list={list} />
          </div>
        </section>
        <aside className="aside" aria-label="Agenda por fecha">
          <DailyProgress />
          <Calendar filtered={filtered} />
        </aside>
      </div>
    </>
  )
}
