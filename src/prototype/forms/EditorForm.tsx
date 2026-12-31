import { Action } from '../components/Controls'
import { ModalHeader } from '../dialogs/Modal'
import { useDemo } from '../hooks/useDemo'
import type { Editor } from '../types/dialogs'
import { useEditor } from './useEditor'
import { formLabels } from './draft'
import { NotesField, FormContext } from './Fields'
import { ClientFields, CaseFields, PhaseFields } from './RecordFields'
import { ReminderFields } from './ReminderFields'

type Props = { editor: Editor }

function EditorFields({ editor }: Props) {
  switch (editor.kind) {
    case 'client':
      return <ClientFields />
    case 'case':
      return <CaseFields id={editor.item?.id} />
    case 'phase':
      return <PhaseFields />
    case 'notes':
      return <NotesField />
    case 'reminder':
      return <ReminderFields reschedule={editor.reschedule} />
  }
}

export function EditorForm({ editor }: Props) {
  const { dialogs } = useDemo()
  const { form, handleDelete, handleSubmit, deletable } = useEditor(editor)
  const [title, verb] = formLabels(editor)
  return (
    <form noValidate autoComplete="off" onSubmit={handleSubmit}>
      <ModalHeader title={title} />
      <div className="form-body">
        <p className="demo-notice">
          <strong>Usa solo datos ficticios.</strong> Esta demo funciona en tu navegador.
        </p>
        <FormContext.Provider value={form}>
          <EditorFields editor={editor} />
        </FormContext.Provider>
      </div>
      <div id="error" role="alert" tabIndex={-1}>
        {form.error?.message}
      </div>
      <div className="actions">
        {deletable && (
          <Action
            act="delete"
            label="Eliminar"
            glyph="trash"
            className="icon delete"
            onClick={handleDelete}
          />
        )}
        <Action act="cancel" onClick={dialogs.cancel}>
          Cancelar
        </Action>
        <button type="submit" className="btn primary">
          {verb}
        </button>
      </div>
    </form>
  )
}
