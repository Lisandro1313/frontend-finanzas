import { useCallback, useEffect, useState } from 'react'
import { obtenerMes } from '../api'
import { hoy, moverMes, nombreMes } from '../formato'
import { Cargando, Mensaje } from './Estado'
import Resumen from './Resumen'
import Movimientos from './Movimientos'
import Categorias from './Categorias'
import FormularioMovimiento from './FormularioMovimiento'
import '../styles/panel.scss'

const VISTAS = { resumen: 'Resumen', movimientos: 'Movimientos', categorias: 'Categorías' }

function Panel({ token, usuario, onSalir }) {
  const [mes, setMes] = useState(() => hoy().slice(0, 7))
  const [vista, setVista] = useState('resumen')
  const [filtro, setFiltro] = useState({ tipo: '', categoria: '' })
  const [datos, setDatos] = useState(null)
  const [error, setError] = useState('')
  // null: cerrado. {}: movimiento nuevo. Con id: edición.
  const [enEdicion, setEnEdicion] = useState(null)

  // Un 401 en cualquier pedido significa que la sesión venció.
  const manejarError = useCallback((err) => {
    if (err.status === 401) onSalir('Tu sesión venció. Volvé a ingresar.')
    else setError(err.message)
  }, [onSalir])

  const cargar = useCallback(async (estaVigente = () => true) => {
    setError('')
    try {
      const nuevos = await obtenerMes(token, mes)
      if (estaVigente()) setDatos(nuevos)
    } catch (err) {
      if (estaVigente()) manejarError(err)
    }
  }, [token, mes, manejarError])

  // Si se cambia de mes antes de que llegue la respuesta, la anterior se descarta.
  useEffect(() => {
    let vigente = true
    setDatos(null)
    cargar(() => vigente)
    return () => { vigente = false }
  }, [cargar])

  const cambiarMes = (cantidad) => {
    setMes(moverMes(mes, cantidad))
    setFiltro({ tipo: '', categoria: '' })
  }

  const verCategoria = (tipo, categoria) => {
    setFiltro({ tipo, categoria })
    setVista('movimientos')
  }

  const alGuardar = (fecha) => {
    setEnEdicion(null)
    // Si se anotó en otro mes, se muestra ese mes.
    const mesGuardado = fecha.slice(0, 7)
    if (mesGuardado !== mes) setMes(mesGuardado)
    else cargar()
  }

  const { nombre, anio } = nombreMes(mes)

  return (
    <div className="panel">
      <header className="panel-barra">
        <span className="marca">Libro de caja</span>
        <nav className="panel-vistas" aria-label="Secciones">
          {Object.entries(VISTAS).map(([clave, titulo]) => (
            <button
              key={clave}
              aria-current={vista === clave ? 'page' : undefined}
              onClick={() => setVista(clave)}
            >
              {titulo}
            </button>
          ))}
        </nav>
        <div className="panel-cuenta">
          {usuario && <span>{usuario.nombre}</span>}
          <button className="enlace" onClick={() => onSalir()}>Salir</button>
        </div>
      </header>

      <main className="panel-contenido">
        <div className="panel-mes">
          <h1 aria-live="polite">{nombre} <span>{anio}</span></h1>
          <div className="panel-flechas">
            <button onClick={() => cambiarMes(-1)} aria-label="Mes anterior">←</button>
            <button onClick={() => cambiarMes(1)} aria-label="Mes siguiente">→</button>
          </div>
          <button className="boton panel-anotar" onClick={() => setEnEdicion({})}>Anotar</button>
        </div>

        {error ? (
          <Mensaje alerta titulo="No pudimos traer los datos" texto={error} accion="Reintentar" onAccion={() => cargar()} />
        ) : !datos ? (
          <Cargando />
        ) : datos.movimientos.length === 0 ? (
          <Mensaje
            titulo={`Todavía no hay nada en ${nombre.toLowerCase()}`}
            texto="Anotá la primera venta o el primer gasto y acá aparece la cuenta del mes."
            accion="Anotar el primero"
            onAccion={() => setEnEdicion({})}
          />
        ) : (
          <>
            {vista === 'resumen' && (
              <Resumen mes={mes} datos={datos} onElegir={setEnEdicion} onVerTodos={() => setVista('movimientos')} />
            )}
            {vista === 'movimientos' && (
              <Movimientos movimientos={datos.movimientos} filtro={filtro} onFiltrar={setFiltro} onElegir={setEnEdicion} />
            )}
            {vista === 'categorias' && <Categorias resumen={datos.resumen} onElegir={verCategoria} />}
          </>
        )}
      </main>

      {enEdicion && (
        <FormularioMovimiento
          token={token}
          movimiento={enEdicion}
          usadas={datos?.resumen.categorias}
          onGuardado={alGuardar}
          onCerrar={() => setEnEdicion(null)}
          onSesionVencida={() => onSalir('Tu sesión venció. Volvé a ingresar.')}
        />
      )}
    </div>
  )
}

export default Panel
