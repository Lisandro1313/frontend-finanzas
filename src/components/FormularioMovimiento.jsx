import { useEffect, useRef, useState } from 'react'
import { eliminarMovimiento, guardarMovimiento } from '../api'
import { hoy, leerMonto } from '../formato'
import '../styles/formulario.scss'

// Sugerencias iniciales. Se puede escribir cualquier otra.
const SUGERIDAS = {
  ventas: ['Productos', 'Servicios', 'Consultoría', 'Otros'],
  gastos: ['Sueldos', 'Alquiler', 'Servicios', 'Marketing', 'Insumos', 'Otros']
}

// Sirve para anotar uno nuevo y para editar: cambia si "movimiento" trae id.
function FormularioMovimiento({ token, movimiento, usadas, onGuardado, onCerrar, onSesionVencida }) {
  const esNuevo = !movimiento.id
  const dialogo = useRef(null)
  const [tipo, setTipo] = useState(movimiento.tipo || 'gastos')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [confirmando, setConfirmando] = useState(false)

  const categorias = new Set([...(usadas?.[tipo] || []).map((fila) => fila.categoria), ...SUGERIDAS[tipo]])

  // showModal() deja el foco adentro y cierra con Escape sin código extra.
  useEffect(() => {
    dialogo.current.showModal()
  }, [])

  const enviar = async (accion, fecha) => {
    setError('')
    setEnviando(true)
    try {
      await accion()
      onGuardado(fecha)
    } catch (err) {
      if (err.status === 401) return onSesionVencida()
      setError(err.message)
      setEnviando(false)
    }
  }

  const guardar = (evento) => {
    evento.preventDefault()
    const datos = Object.fromEntries(new FormData(evento.target))
    const monto = leerMonto(datos.monto)
    if (!monto) return setError('Revisá el monto. Por ejemplo: 1500 o 1.500,50.')

    enviar(
      () => guardarMovimiento(token, {
        tipo,
        id: movimiento.id,
        fecha: datos.fecha,
        categoria: datos.categoria,
        descripcion: datos.descripcion,
        monto
      }),
      datos.fecha
    )
  }

  const eliminar = () => {
    if (!confirmando) return setConfirmando(true)
    enviar(() => eliminarMovimiento(token, movimiento), movimiento.fecha)
  }

  return (
    <dialog ref={dialogo} className="formulario" onClose={onCerrar} aria-labelledby="titulo-formulario">
      <form onSubmit={guardar}>
        <h2 id="titulo-formulario">
          {esNuevo ? 'Anotar movimiento' : `Editar ${tipo === 'ventas' ? 'venta' : 'gasto'}`}
        </h2>

        {esNuevo && (
          <fieldset className="formulario-tipo">
            <legend className="solo-lectores">Tipo</legend>
            {[['gastos', 'Gasto'], ['ventas', 'Venta']].map(([valor, titulo]) => (
              <label key={valor} className={valor}>
                <input type="radio" name="tipo" value={valor} checked={tipo === valor} onChange={() => setTipo(valor)} />
                <span>{titulo}</span>
              </label>
            ))}
          </fieldset>
        )}

        <label className="formulario-monto">
          Monto
          <span>
            $
            <input
              name="monto"
              inputMode="decimal"
              autoComplete="off"
              placeholder="0,00"
              defaultValue={movimiento.monto?.replace('.', ',')}
              autoFocus
              required
            />
          </span>
        </label>

        <div className="formulario-fila">
          <label>
            Categoría
            <input name="categoria" list="categorias" maxLength={40} autoComplete="off" defaultValue={movimiento.categoria} required />
            <datalist id="categorias">
              {[...categorias].map((categoria) => <option key={categoria} value={categoria} />)}
            </datalist>
          </label>
          <label>
            Fecha
            <input name="fecha" type="date" defaultValue={movimiento.fecha || hoy()} required />
          </label>
        </div>

        <label>
          Detalle (opcional)
          <input name="descripcion" maxLength={300} autoComplete="off" defaultValue={movimiento.descripcion || ''} />
        </label>

        {error && <p className="error" role="alert">{error}</p>}

        <div className="formulario-acciones">
          {!esNuevo && (
            <button type="button" className="boton boton-peligro" onClick={eliminar} disabled={enviando}>
              {confirmando ? '¿Seguro? Eliminar' : 'Eliminar'}
            </button>
          )}
          <button type="button" className="boton boton-suave" onClick={() => dialogo.current.close()}>Cancelar</button>
          <button className="boton" disabled={enviando}>{enviando ? 'Guardando…' : 'Guardar'}</button>
        </div>
      </form>
    </dialog>
  )
}

export default FormularioMovimiento
