import { ClientDetail } from './ClientDetail'
import { CaseDetail } from './CaseDetail'
import { useDemo } from '../hooks/useDemo'
import { Action } from '../components/Controls'
import { labels } from '../types/navigation'
import { byId } from '../services/records'

export function Detail() {
  const { ui, nav, person, db } = useDemo()
  return (
    <>
      <Action act="back" onClick={nav.back} className="back" glyph="back">
        Volver a {ui.from || labels[nav.section]}
      </Action>
      {ui.page === 'client' ? (
        <ClientDetail item={person(ui.id)} />
      ) : (
        <CaseDetail item={byId(db.cases, ui.id)} />
      )}
    </>
  )
}
