import type { Case, Client } from '../types/records'
import { useDemo } from '../hooks/useDemo'
import type { ReactNode } from 'react'
import { Action, Empty } from './Controls'
import { Icon, type Glyph } from './Icon'

export function Block({
  title,
  glyph,
  action,
  children,
}: {
  title: string
  glyph: Glyph
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="panel block">
      <div className="block-head">
        <h2>
          <Icon name={glyph} />
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export function Info({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div>
      <dt>{name}</dt>
      <dd>{children || '—'}</dd>
    </div>
  )
}

export function Notes({ item }: { item: Client | Case }) {
  const { dialogs } = useDemo()

  function editNotes() {
    dialogs.open({ kind: 'notes', item })
  }
  return (
    <Block
      title="Notas"
      glyph="note"
      action={
        <Action
          act="notes"
          onClick={editNotes}
          className="text-btn"
          glyph={item.notes ? 'edit' : 'plus'}
          targetId={item.id}
        >
          {item.notes ? 'Editar' : 'Añadir'}
        </Action>
      }
    >
      {item.notes ? (
        <p className="notes">{item.notes}</p>
      ) : (
        <Empty title="Sin notas" body="Añade información de seguimiento." />
      )}
    </Block>
  )
}
