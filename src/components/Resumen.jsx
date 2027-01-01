import { lazy, Suspense } from 'react'
import { formatearMonto } from '../formato'
import ListaMovimientos from './ListaMovimientos'
import '../styles/resumen.scss'

// Recharts es lo más pesado de la app: se descarga aparte, recién cuando hace falta.
const Grafico = lazy(() => import('./Grafico'))

function Resumen({ mes, datos, onElegir, onVerTodos }) {
  const { resumen, movimientos, porDia } = datos

  return (
    <>
      <div className="resumen">
        <dl className="cuenta">
          <div>
            <dt><i className="marca-ventas" />Ventas</dt>
            <dd>{formatearMonto(resumen.ventas)}</dd>
          </div>
          <div>
            <dt><i className="marca-gastos" />Gastos</dt>
            <dd>−{formatearMonto(resumen.gastos)}</dd>
          </div>
          <div className="cuenta-balance">
            <dt>{resumen.balance.startsWith('-') ? 'Faltante' : 'Queda'}</dt>
            <dd>{formatearMonto(resumen.balance)}</dd>
          </div>
        </dl>
        <Suspense fallback={<div className="grafico" />}>
          <Grafico mes={mes} porDia={porDia} />
        </Suspense>
      </div>

      <section className="ultimos">
        <div className="ultimos-titulo">
          <h2>Lo último</h2>
          <button className="enlace" onClick={onVerTodos}>Ver todos ({movimientos.length})</button>
        </div>
        <ListaMovimientos movimientos={movimientos.slice(0, 5)} onElegir={onElegir} />
      </section>
    </>
  )
}

export default Resumen
