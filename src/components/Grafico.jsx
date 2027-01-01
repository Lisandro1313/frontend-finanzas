import { Bar, BarChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { armarDias, formatearDia, formatearMonto } from '../formato'

const corto = new Intl.NumberFormat('es-AR', { notation: 'compact', maximumFractionDigits: 1 })

function Detalle({ active, payload }) {
  if (!active || !payload?.length) return null
  const { fecha, ventas, gastos } = payload[0].payload
  return (
    <div className="grafico-detalle">
      <strong>{formatearDia(fecha)}</strong>
      <span><i className="marca-ventas" />Ventas {formatearMonto(ventas)}</span>
      <span><i className="marca-gastos" />Gastos {formatearMonto(Math.abs(gastos))}</span>
    </div>
  )
}

// Un día por barra: las ventas suben y los gastos bajan desde la misma línea.
function Grafico({ mes, porDia }) {
  return (
    <figure className="grafico">
      <figcaption>Ventas y gastos por día</figcaption>
      <ResponsiveContainer width="100%" height={230}>
        <BarChart data={armarDias(mes, porDia)} stackOffset="sign" margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
          <XAxis dataKey="dia" tickLine={false} axisLine={false} interval={4} tick={{ fontSize: 12, fill: '#55635b' }} />
          <YAxis width={52} tickLine={false} axisLine={false} tickCount={5} tickFormatter={(valor) => corto.format(Math.abs(valor))} tick={{ fontSize: 12, fill: '#55635b' }} />
          <Tooltip content={<Detalle />} cursor={{ fill: '#17211c', fillOpacity: 0.07 }} isAnimationActive={false} />
          <ReferenceLine y={0} stroke="#17211c" />
          <Bar dataKey="ventas" stackId="dia" fill="#0f7d5c" maxBarSize={14} isAnimationActive={false} />
          <Bar dataKey="gastos" stackId="dia" fill="#c2491d" maxBarSize={14} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </figure>
  )
}

export default Grafico
