import { useDemo } from '../hooks/useDemo'
import { Field, NotesField, Picker, useForm } from './Fields'
import { statuses } from '../components/Menu'
import { clientOptions, dateRange } from './draft'
import { pendingFor } from '../services/records'
import { many } from '../services/format'
const documents = [
  { value: '', label: 'Sin documento' },
  ...['DNI', 'NIE', 'Pasaporte'].map((value) => ({ value, label: value })),
]
const clientStates = [
  { value: 'yes', label: 'Activo' },
  { value: 'no', label: 'Inactivo' },
]
const caseStates = [
  { value: 'open', label: 'Abierto' },
  { value: 'closed', label: 'Cerrado' },
]

export function ClientFields() {
  return (
    <>
      <Field
        label="Nombre completo"
        name="name"
        required
        maxLength={140}
        placeholder="Nombre y apellidos"
      />
      <div className="pair">
        <Field label="Correo electrónico" name="email" type="email" maxLength={200} />
        <Field label="Teléfono" name="phone" type="tel" maxLength={35} />
      </div>
      <div className="pair">
        <Picker label="Documento" name="docType" options={documents} />
        <Field label="Número de documento" name="doc" maxLength={50} />
      </div>
      <Picker label="Estado" name="active" options={clientStates} />
      <NotesField />
    </>
  )
}

export function CaseFields({ id }: { id?: string }) {
  const { db } = useDemo()
  const { draft } = useForm()
  const pending = id ? pendingFor(db, id).length : 0
  const clients = clientOptions(db)
  return (
    <>
      <Field label="Nombre del expediente" name="title" required maxLength={180} />
      <Picker label="Cliente" name="client" options={clients} searchable required />
      <div className="pair">
        <Field label="Referencia" name="ref" required maxLength={40} />
        <Field label="Área jurídica" name="area" maxLength={80} />
      </div>
      <div className="pair">
        <Field label="Fecha de apertura" name="openedOn" type="date" required />
        <Picker label="Estado" name="status" options={caseStates} />
      </div>
      {draft.status === 'closed' && (
        <div id="closing">
          <Field label="Fecha de cierre" type="date" name="closedOn" required />
          {pending > 0 && (
            <p className="help" id="pending-info">
              Hay {many(pending, 'recordatorio pendiente', 'recordatorios pendientes')}. Resuélvelos
              o reasígnalos antes de cerrar.
            </p>
          )}
        </div>
      )}
      <p className="help" id="range" aria-live="polite">
        {dateRange(draft)}
      </p>
    </>
  )
}

export function PhaseFields() {
  return (
    <>
      <Field label="Nombre de la fase" name="name" required maxLength={180} />
      <Picker label="Estado" name="status" options={statuses} />
    </>
  )
}
