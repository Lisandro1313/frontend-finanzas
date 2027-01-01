import { useState } from 'react'
import { ingresar, registrar } from '../api'
import { Espera } from './Estado'
import '../styles/ingreso.scss'

function Ingreso({ aviso, onEntrar }) {
  const [esNueva, setEsNueva] = useState(false)
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  const enviar = async (evento) => {
    evento.preventDefault()
    const datos = Object.fromEntries(new FormData(evento.target))
    setError('')
    setEnviando(true)

    try {
      if (esNueva) await registrar(datos)
      const { token, usuario } = await ingresar(datos)
      onEntrar(token, usuario)
    } catch (err) {
      setError(err.message)
      setEnviando(false)
    }
  }

  const cambiarModo = () => {
    setEsNueva(!esNueva)
    setError('')
  }

  return (
    <main className="ingreso">
      <div className="ingreso-presentacion">
        <h1>Libro de caja</h1>
        <p>Anotá lo que entra y lo que sale. A fin de mes, la cuenta ya está hecha.</p>
      </div>

      <form className="ingreso-formulario" onSubmit={enviar}>
        <h2>{esNueva ? 'Crear cuenta' : 'Ingresar'}</h2>
        {aviso && !error && <p className="aviso" role="status">{aviso}</p>}

        {esNueva && (
          <label>
            Nombre
            <input name="nombre" autoComplete="name" maxLength={80} required />
          </label>
        )}
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Contraseña
          <input
            name="password"
            type="password"
            autoComplete={esNueva ? 'new-password' : 'current-password'}
            minLength={esNueva ? 8 : undefined}
            aria-describedby={esNueva ? 'ayuda-clave' : undefined}
            required
          />
        </label>
        {esNueva && <p className="ayuda" id="ayuda-clave">Al menos 8 caracteres.</p>}

        {error && <p className="error" role="alert">{error}</p>}

        <button className="boton" disabled={enviando}>
          {enviando ? 'Un momento…' : esNueva ? 'Crear cuenta' : 'Ingresar'}
        </button>
        {enviando && <Espera />}

        <p className="ingreso-cambio">
          {esNueva ? '¿Ya tenés cuenta?' : '¿Primera vez?'}{' '}
          <button type="button" className="enlace" onClick={cambiarModo}>
            {esNueva ? 'Ingresar' : 'Crear cuenta'}
          </button>
        </p>
      </form>
    </main>
  )
}

export default Ingreso
