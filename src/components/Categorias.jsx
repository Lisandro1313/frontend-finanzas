import { formatearMonto } from '../formato'
import '../styles/categorias.scss'

function Grupo({ tipo, titulo, filas, total, onElegir }) {
  return (
    <section className={`grupo ${tipo}`}>
      <h2>{titulo} <span>{formatearMonto(total)}</span></h2>
      {filas.length === 0 && <p className="ayuda">Nada anotado este mes.</p>}
      <ul>
        {filas.map((fila) => {
          // Solo para el ancho de la barra y el porcentaje que se muestra.
          const porcentaje = (Number(fila.total) / Number(total)) * 100
          return (
            <li key={fila.categoria}>
              <button onClick={() => onElegir(tipo, fila.categoria)}>
                <span>{fila.categoria}</span>
                <span className="grupo-monto">{formatearMonto(fila.total)}</span>
                <span className="grupo-barra"><i style={{ width: `${porcentaje}%` }} /></span>
                <span className="grupo-porcentaje">{porcentaje < 1 ? '<1' : Math.round(porcentaje)}%</span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Categorias({ resumen, onElegir }) {
  return (
    <div className="categorias">
      <Grupo tipo="gastos" titulo="En qué se fue" filas={resumen.categorias.gastos} total={resumen.gastos} onElegir={onElegir} />
      <Grupo tipo="ventas" titulo="De dónde entró" filas={resumen.categorias.ventas} total={resumen.ventas} onElegir={onElegir} />
    </div>
  )
}

export default Categorias
