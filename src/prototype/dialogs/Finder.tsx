import { Fragment } from 'react'
import { Icon } from '../components/Icon'
import { ModalHeader } from './Modal'
import { hitId, useFinder } from '../hooks/useFinder'

export function Finder() {
  const { hint, query, active, groups, handleClick, handleQuery, handleKey } = useFinder()
  return (
    <>
      <ModalHeader title="Buscar en el despacho" />
      <div className="find-line">
        <Icon name="search" />
        <input
          id="everywhere"
          autoComplete="off"
          inputMode="search"
          role="combobox"
          aria-controls="hits"
          aria-label={hint}
          placeholder={hint}
          aria-expanded="true"
          aria-autocomplete="list"
          aria-activedescendant={active && hitId(active)}
          value={query}
          onChange={handleQuery}
          onKeyDown={handleKey}
        />
      </div>
      <div className="hit-area" tabIndex={0} role="region" aria-label="Lista de resultados">
        <div role="listbox" aria-label="Resultados" id="hits">
          {groups.map((group) => (
            <Fragment key={group.label}>
              <div className="hit-group" role="presentation">
                {group.label}
              </div>
              {group.hits.map((hit) => (
                <div
                  className="hit"
                  role="option"
                  aria-selected={active === hit}
                  id={hitId(hit)}
                  key={hit.id}
                  onClick={handleClick}
                >
                  <Icon name={group.glyph} />
                  <div>
                    <strong>{hit.text}</strong>
                    <small>{hit.sub}</small>
                  </div>
                  <Icon name="next" />
                </div>
              ))}
            </Fragment>
          ))}
        </div>
        <p id="find-message" role="status">
          {!groups.length && (query ? 'Sin resultados' : hint)}
        </p>
      </div>
      <div className="find-help">
        ↑ ↓ &nbsp; Elegir &nbsp; · &nbsp; Intro &nbsp; Abrir &nbsp; · &nbsp; Esc &nbsp; Cerrar
      </div>
    </>
  )
}
