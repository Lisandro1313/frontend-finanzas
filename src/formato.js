// Montos y fechas. Los montos viajan como texto ("1500.50") y acá solo se
// muestran: los totales los calcula la API, así no hay sumas con decimales.

const pesos = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' })

export const formatearMonto = (texto) => pesos.format(texto).replace('-', '−')

// Lo que escribe la persona -> "1500.50", o null si no se entiende.
// Acepta "1500", "1500,5", "1500.50", "1.500" y "1.500,50".
export function leerMonto(texto) {
  let limpio = texto.replace(/[\s$]/g, '')
  const puntosDeMiles = /^\d{1,3}(\.\d{3})+(,\d{1,2})?$/
  if (puntosDeMiles.test(limpio)) limpio = limpio.replaceAll('.', '')
  limpio = limpio.replace(',', '.')
  return /^\d{1,8}(\.\d{1,2})?$/.test(limpio) && Number(limpio) > 0 ? limpio : null
}

// Fecha local en formato AAAA-MM-DD. toISOString() usaría UTC y de noche daría mañana.
export function hoy(ahora = new Date()) {
  const mes = String(ahora.getMonth() + 1).padStart(2, '0')
  const dia = String(ahora.getDate()).padStart(2, '0')
  return `${ahora.getFullYear()}-${mes}-${dia}`
}

// moverMes("2026-12", 1) -> "2027-01"
export function moverMes(mes, cantidad) {
  const [anio, numero] = mes.split('-').map(Number)
  return hoy(new Date(anio, numero - 1 + cantidad, 1)).slice(0, 7)
}

const MESES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
]

export function nombreMes(mes) {
  const [anio, numero] = mes.split('-')
  return { nombre: MESES[Number(numero) - 1], anio }
}

// "2026-12-05" -> "05/12"
export const formatearDia = (fecha) => `${fecha.slice(8, 10)}/${fecha.slice(5, 7)}`

// Un elemento por cada día del mes; los gastos van en negativo para dibujarse hacia abajo.
// Number() alcanza: estos valores solo definen el alto de las barras.
export function armarDias(mes, { ventas, gastos }) {
  const [anio, numero] = mes.split('-').map(Number)
  const cantidad = new Date(anio, numero, 0).getDate()
  const totalDe = (filas, fecha) => Number(filas.find((fila) => fila.fecha === fecha)?.total || 0)

  return Array.from({ length: cantidad }, (_, i) => {
    const fecha = `${mes}-${String(i + 1).padStart(2, '0')}`
    return { dia: i + 1, fecha, ventas: totalDe(ventas, fecha), gastos: -totalDe(gastos, fecha) }
  })
}
