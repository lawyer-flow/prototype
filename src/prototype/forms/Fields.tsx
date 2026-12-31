import { createContext, useContext, type ChangeEvent, type ComponentProps } from 'react'
import { Menu, type Option } from '../components/Menu'
import { Icon } from '../components/Icon'
import type { FormState } from './useEditor'
import type { FieldName } from './draft'
export const FormContext = createContext<FormState | null>(null)

export function useForm() {
  const state = useContext(FormContext)
  if (!state) throw new Error('FormContext is missing')
  return state
}

function useField(name: FieldName) {
  const { draft, error, change } = useForm()
  const invalid = error?.field === name
  const props = {
    id: 'f-' + name,
    'aria-invalid': invalid,
    'aria-describedby': invalid ? 'error' : undefined,
  }
  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    change(name, event.currentTarget.value)
  }
  function handleChoose(value: string) {
    change(name, value)
  }
  return { value: draft[name], props, handleChange, handleChoose }
}

type Props = { label: string; name: FieldName; required?: boolean }

export function Field({
  label,
  name,
  required,
  type = 'text',
  ...rest
}: Props & ComponentProps<'input'>) {
  const { value, props, handleChange } = useField(name)
  const limits = type === 'date' ? { min: '1000-01-01', max: '9999-12-31' } : {}
  return (
    <div className="field">
      <label htmlFor={props.id}>
        {label}
        {required && ' *'}
      </label>
      <input
        {...props}
        {...limits}
        {...rest}
        type={type}
        name={name}
        value={value}
        required={required}
        onChange={handleChange}
      />
    </div>
  )
}

export function NotesField() {
  const { value, props, handleChange } = useField('notes')
  return (
    <div className="field">
      <label htmlFor={props.id}>Notas</label>
      <textarea
        {...props}
        rows={4}
        maxLength={10000}
        name="notes"
        value={value}
        onChange={handleChange}
      />
    </div>
  )
}

export function Picker({
  name,
  label,
  options,
  searchable,
  required,
}: Props & { options: Option[]; searchable?: boolean }) {
  const { value, props, handleChoose } = useField(name)
  const text = options.find((o) => o.value === value)?.label ?? 'Selecciona una opción'
  return (
    <div className="field">
      <label htmlFor={props.id}>
        {label}
        {required && ' *'}
      </label>
      <Menu
        {...props}
        act="pick"
        targetId={name}
        options={options}
        className="picker"
        label={label + ' · ' + text}
        selected={value}
        searchable={searchable}
        onChoose={handleChoose}
      >
        <span>{text}</span>
        <Icon name="down" />
      </Menu>
    </div>
  )
}
