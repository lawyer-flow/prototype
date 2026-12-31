import type { MouseEvent } from 'react'
import { useDemo } from '../hooks/useDemo'
import { Field, Picker, useForm } from './Fields'
import { caseOptions, preview } from './draft'
import { Action } from '../components/Controls'
import { day } from '../services/format'
const shortcuts = [
  [0, 'Hoy'],
  [1, 'Mañana'],
  [7, 'En 7 días'],
] as const

export function ReminderFields({ reschedule }: { reschedule?: boolean }) {
  const { db } = useDemo()
  const { draft, change } = useForm()
  const options = caseOptions(db, draft.caseId)
  function handleDate(event: MouseEvent<HTMLButtonElement>) {
    change('date', event.currentTarget.value)
  }
  return (
    <>
      {reschedule ? (
        <p className="subject">{draft.title}</p>
      ) : (
        <>
          <Field
            label="Acción"
            name="title"
            required
            maxLength={220}
            placeholder="¿Qué tienes que hacer?"
          />
          <Picker name="caseId" label="Expediente (opcional)" options={options} searchable />
        </>
      )}
      <div className="pair">
        <Field label="Vencimiento" name="date" type="date" required />
        <Field label="Hora (opcional)" name="time" type="time" />
      </div>
      <div className="quick">
        {shortcuts.map(([n, label]) => (
          <Action
            key={n}
            act="quick"
            targetId={String(n)}
            className="btn small"
            value={day(n)}
            aria-pressed={day(n) === draft.date}
            onClick={handleDate}
          >
            {label}
          </Action>
        ))}
      </div>
      <Field
        label="Avisar con antelación (días naturales)"
        name="notice"
        type="number"
        required
        min={0}
        max={36500}
        step={1}
        inputMode="numeric"
      />
      <p className="help" id="preview" aria-live="polite">
        {preview(draft)}
      </p>
    </>
  )
}
