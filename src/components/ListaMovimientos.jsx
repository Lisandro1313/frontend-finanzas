import { formatearDia, formatearMonto } from '../formato'
import '../styles/movimientos.scss'

// Como en un libro contable: una columna para lo que entra y otra para lo que sale.
function ListaMovimientos({ movimientos, onElegir }) {
  return (
    <div className="lista">
      <div className="lista-titulos" aria-hidden="true">
        <span>Fecha</span>
        <span>Detalle</span>
        <span>Ventas</span>
        <span>Gastos</span>
      </div>
      <ul>
        {movimientos.map((movimiento) => (
          <li key={`${movimiento.tipo}-${movimiento.id}`}>
            <button className={`renglon ${movimiento.tipo}`} onClick={() => onElegir(movimiento)}>
              <span className="renglon-fecha">{formatearDia(movimiento.fecha)}</span>
              <span className="renglon-detalle">
                <strong>{movimiento.categoria}</strong>
                {movimiento.descripcion && <span>{movimiento.descripcion}</span>}
              </span>
              <span className="renglon-monto">
                <span className="solo-lectores">{movimiento.tipo === 'ventas' ? 'Venta de' : 'Gasto de'} </span>
                {movimiento.tipo === 'gastos' && '−'}{formatearMonto(movimiento.monto)}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ListaMovimientos
