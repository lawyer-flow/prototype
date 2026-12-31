import type { CSSProperties } from 'react'
import { useDemo } from '../hooks/useDemo'
import { useCalendar } from '../hooks/useCalendar'
import { calendarDays, dailyProgress } from '../services/agenda'
import type { Reminder } from '../types/records'
import { Action, Progress } from './Controls'
import { Sky } from './Sky'
import { today, monthBy, fmt, cap } from '../services/format'

export function Calendar({ filtered }: { filtered: Reminder[] }) {
  const { ui } = useDemo()
  const m = ui.month
  const days = calendarDays(filtered, ui)
  const { inert, handleDay, handleArrow, handleMonth, handleToday } = useCalendar()
  return (
    <div id="calendar" inert={inert} className="cal-slot">
      <div>
        <section
          className="panel calendar"
          aria-label={'Calendario de ' + (ui.done ? 'completados' : 'pendientes')}
        >
          <div className="cal-head">
            <h2 aria-live="polite">
              {cap(fmt(m, { month: 'long' }))} {m.slice(0, 4)}
            </h2>
            {m !== monthBy(today()) && (
              <Action act="this-month" onClick={handleToday} className="text-btn">
                Hoy
              </Action>
            )}
            <Action
              act="month"
              onClick={handleMonth}
              label="Mes anterior"
              glyph="prev"
              targetId="-1"
              value="-1"
              className="icon"
            />
            <Action
              act="month"
              onClick={handleMonth}
              label="Mes siguiente"
              glyph="next"
              targetId="1"
              value="1"
              className="icon"
            />
          </div>
          <div className="grid-days" aria-label="Seleccionar fecha" role="group">
            {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((t) => (
              <span key={t} aria-hidden="true">
                {t}
              </span>
            ))}
            {days.map(({ d, cls, label, isToday, tabIndex }) => (
              <Action
                key={d}
                act="day"
                targetId={d}
                className={cls}
                label={label}
                aria-pressed={d === ui.date}
                aria-current={isToday ? 'date' : undefined}
                tabIndex={tabIndex}
                value={d}
                onClick={handleDay}
                onKeyDown={handleArrow}
              >
                {Number(d.slice(-2))}
              </Action>
            ))}
          </div>
          <div className="legend">
            {ui.done ? (
              <span className="finished">Completados</span>
            ) : (
              <>
                <span>Pendientes</span>
                <span className="late">Vencidos</span>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

export function DailyProgress() {
  const { db, ui } = useDemo()
  const { done, total, pct, title, description } = dailyProgress(db.reminders, ui.date)
  return (
    <section
      className={'day-panel ' + (pct === 100 ? 'all-done' : '')}
      data-percent={pct}
      style={{ '--pct': pct + '%' } as CSSProperties}
    >
      <div className="day-head">
        <h2>{total && total === done ? 'Todo completado' : title}</h2>
        <strong>{total ? pct + '%' : ''}</strong>
      </div>
      {total > 0 && <Progress n={done} total={total} label={title} />}
      <p>{description} </p>
      <div className="cityscape">
        <Sky />
      </div>
    </section>
  )
}
