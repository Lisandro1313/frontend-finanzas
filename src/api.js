// Único lugar que habla con las dos API.
const AUTH = import.meta.env.VITE_API_AUTH_URL || 'http://localhost:3002'
const FINANZAS = import.meta.env.VITE_API_FINANZAS_URL || 'http://localhost:3001'

async function pedir(url, { token, metodo = 'GET', cuerpo } = {}) {
  const headers = {}
  if (token) headers.Authorization = `Bearer ${token}`
  if (cuerpo) headers['Content-Type'] = 'application/json'

  let respuesta
  try {
    respuesta = await fetch(url, { method: metodo, headers, body: cuerpo && JSON.stringify(cuerpo) })
  } catch {
    throw new Error('No pudimos conectarnos. Revisá tu conexión y probá de nuevo.')
  }

  const datos = await respuesta.json().catch(() => ({}))
  if (!respuesta.ok) {
    const error = new Error(datos.error || 'Algo salió mal. Probá de nuevo.')
    error.status = respuesta.status
    throw error
  }
  return datos
}

export const registrar = (datos) =>
  pedir(`${AUTH}/auth/register`, { metodo: 'POST', cuerpo: datos })

export const ingresar = ({ email, password }) =>
  pedir(`${AUTH}/auth/login`, { metodo: 'POST', cuerpo: { email, password } })

export const obtenerUsuario = (token) => pedir(`${AUTH}/auth/me`, { token })

// Todo lo que muestra el panel para un mes ("2027-01").
export async function obtenerMes(token, mes) {
  const [ventas, gastos, resumen, porDia] = await Promise.all([
    pedir(`${FINANZAS}/ventas?mes=${mes}`, { token }),
    pedir(`${FINANZAS}/gastos?mes=${mes}`, { token }),
    pedir(`${FINANZAS}/dashboard/resumen?mes=${mes}`, { token }),
    pedir(`${FINANZAS}/dashboard/line-chart?mes=${mes}`, { token })
  ])

  const movimientos = [
    ...ventas.map((venta) => ({ ...venta, tipo: 'ventas' })),
    ...gastos.map((gasto) => ({ ...gasto, tipo: 'gastos' }))
  ].sort((a, b) => b.fecha.localeCompare(a.fecha) || b.createdAt.localeCompare(a.createdAt))

  return { movimientos, resumen, porDia }
}

// "tipo" es "ventas" o "gastos", igual que la ruta de la API.
export const guardarMovimiento = (token, { tipo, id, ...datos }) =>
  pedir(`${FINANZAS}/${tipo}${id ? `/${id}` : ''}`, {
    token,
    metodo: id ? 'PUT' : 'POST',
    cuerpo: datos
  })

export const eliminarMovimiento = (token, { tipo, id }) =>
  pedir(`${FINANZAS}/${tipo}/${id}`, { token, metodo: 'DELETE' })
