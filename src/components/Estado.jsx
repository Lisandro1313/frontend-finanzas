import { useEffect, useState } from 'react'
import '../styles/estado.scss'

// La demo usa un servidor gratuito que se duerme: si tarda, se explica por qué.
export function Espera() {
  const [tarda, setTarda] = useState(false)

  useEffect(() => {
    const reloj = setTimeout(() => setTarda(true), 5000)
    return () => clearTimeout(reloj)
  }, [])

  return tarda && <p className="espera">El servidor se está despertando. Puede tardar hasta un minuto.</p>
}

export function Cargando() {
  return (
    <div className="cargando" role="status">
      <span className="solo-lectores">Cargando movimientos</span>
      {[1, 2, 3, 4, 5].map((n) => <div key={n} className="cargando-renglon" aria-hidden="true" />)}
      <Espera />
    </div>
  )
}

export function Mensaje({ titulo, texto, accion, onAccion, alerta = false }) {
  return (
    <div className="mensaje" role={alerta ? 'alert' : undefined}>
      <h2>{titulo}</h2>
      <p>{texto}</p>
      {accion && <button className="boton" onClick={onAccion}>{accion}</button>}
    </div>
  )
}
