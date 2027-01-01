import ListaMovimientos from './ListaMovimientos'
import { Mensaje } from './Estado'

function Movimientos({ movimientos, filtro, onFiltrar, onElegir }) {
  const delTipo = movimientos.filter((m) => !filtro.tipo || m.tipo === filtro.tipo)
  const categorias = [...new Set(delTipo.map((m) => m.categoria))].sort((a, b) => a.localeCompare(b))
  const visibles = delTipo.filter((m) => !filtro.categoria || m.categoria === filtro.categoria)

  return (
    <section>
      <div className="filtros">
        <label>
          Tipo
          <select value={filtro.tipo} onChange={(e) => onFiltrar({ tipo: e.target.value, categoria: '' })}>
            <option value="">Ventas y gastos</option>
            <option value="ventas">Ventas</option>
            <option value="gastos">Gastos</option>
          </select>
        </label>
        <label>
          Categoría
          <select value={filtro.categoria} onChange={(e) => onFiltrar({ ...filtro, categoria: e.target.value })}>
            <option value="">Todas</option>
            {/* La elegida se agrega aunque se haya borrado su último movimiento. */}
            {[...new Set([...categorias, filtro.categoria])].filter(Boolean).map((categoria) => (
              <option key={categoria}>{categoria}</option>
            ))}
          </select>
        </label>
        <p role="status">{visibles.length} de {movimientos.length}</p>
      </div>

      {visibles.length > 0 ? (
        <ListaMovimientos movimientos={visibles} onElegir={onElegir} />
      ) : (
        <Mensaje
          titulo="Nada con ese filtro"
          texto="Este mes hay movimientos, pero ninguno coincide."
          accion="Quitar el filtro"
          onAccion={() => onFiltrar({ tipo: '', categoria: '' })}
        />
      )}
    </section>
  )
}

export default Movimientos
