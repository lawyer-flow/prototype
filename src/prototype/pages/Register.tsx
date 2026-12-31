import { useDemo } from '../hooks/useDemo'
import { Action, Title, Create, Search, Empty, Filters } from '../components/Controls'
import { RegisterRow } from '../components/RegisterRow'
import { many } from '../services/format'
import { registry } from '../services/register'
import { labels } from '../types/navigation'

export function Register() {
  const { db, ui, stage, nav, resetFilters } = useDemo()
  const { clients, all, options, placeholder, items, headers } = registry(db, ui, stage)
  const title = labels[nav.section]
  const act = clients ? 'new-client' : 'new-case',
    name = clients ? 'Nuevo cliente' : 'Nuevo expediente'
  return (
    <>
      <Title name={title} action={<Create act={act} name={name} />} />
      <section className="panel list register">
        <div className="toolbar">
          <Filters label="Filtrar por estado" act="filter" value={ui.filter} options={options} />
          <Search placeholder={placeholder} />
        </div>
        <div id="results">
          <span className="sr" role="status">
            {many(items.length, 'resultado')}
          </span>
          {!all.length ? (
            <Empty
              title={clients ? 'Aún no hay clientes' : 'Aún no hay expedientes'}
              body={
                clients
                  ? 'Empieza con el nombre de un cliente de prueba.'
                  : 'Abre el primer expediente desde la ficha de un cliente.'
              }
            >
              <Create act={act} name={name} compact />
            </Empty>
          ) : !items.length ? (
            <Empty title="Sin resultados" body="Prueba con otros términos o cambia el estado.">
              <Action act="reset-filter" onClick={resetFilters} className="btn small">
                Limpiar filtros
              </Action>
            </Empty>
          ) : (
            <>
              <table className={ui.page} aria-label={title}>
                <thead>
                  <tr>
                    {headers.map((heading) => (
                      <th key={heading} scope="col">
                        {heading}
                      </th>
                    ))}
                    <th aria-label="Abrir ficha" />
                  </tr>
                </thead>
                <tbody>
                  {items.map((record) => (
                    <RegisterRow key={record.id} item={record} />
                  ))}
                </tbody>
              </table>
              <div className="foot">
                {items.length} de {many(all.length, clients ? 'cliente' : 'expediente')}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
