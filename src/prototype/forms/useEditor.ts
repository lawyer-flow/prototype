import { useState, type SubmitEvent } from 'react'
import { initialDraft, type FieldName } from './draft'
import { validateFields, prepare } from './submit'
import { useDemo } from '../hooks/useDemo'
import { useRemoval } from '../hooks/useRemoval'
import { focusAfterRender } from '../services/navigation'
import type { Editor, Issue } from '../types/dialogs'

export function useEditor(editor: Editor) {
  const { ui, db, data, dialogs, nav } = useDemo()
  const remove = useRemoval()
  const [initial] = useState(() => initialDraft(editor, db, ui.date))
  const [draft, setDraft] = useState(initial)
  const [error, setError] = useState<Issue>()

  function change(name: FieldName, value: string) {
    const next = { ...draft, [name]: value }
    setDraft(next)
    setError(undefined)
    dialogs.setDirty(
      (Object.keys(next) as FieldName[]).some((k) => next[k].trim() !== initial[k].trim()),
    )
  }

  function handleDelete() {
    if (editor.kind === 'phase' && editor.item)
      remove({ kind: 'phase', parent: editor.parent, item: editor.item })
    if (editor.kind === 'reminder' && editor.item) remove({ kind: 'reminder', item: editor.item })
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = validateFields(event.currentTarget) ?? prepare(editor, db, draft)
    if ('field' in result) {
      setError(result)
      focusAfterRender('#f-' + result.field, true)
      return
    }
    const { open, message, next, warning } = result
    function save() {
      if (!data.save(next, message)) {
        setError({
          field: '',
          message:
            'No se han guardado los cambios. Revisa los datos o recarga si otra pestaña ha modificado la demo.',
        })
        return
      }
      dialogs.close()
      if (open) nav.go(open.page, open.id)
      if (editor.kind === 'client' && editor.nextCase && open)
        dialogs.open({ kind: 'case', clientId: open.id })
      if (editor.kind === 'reminder' && !editor.item && ui.page === 'agenda')
        nav.update({ done: false, folded: [], q: '', date: ui.date === draft.date ? ui.date : '' })
    }
    if (warning) dialogs.confirm({ ...warning, no: 'Revisar', perform: save })
    else save()
  }
  const deletable =
    !!editor.item && (editor.kind === 'phase' || (editor.kind === 'reminder' && !editor.reschedule))
  return { form: { draft, error, change }, handleSubmit, handleDelete, deletable }
}

export type FormState = ReturnType<typeof useEditor>['form']
