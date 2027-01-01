import { useCallback, useEffect, useState } from 'react'
import { obtenerUsuario } from './api'
import Ingreso from './components/Ingreso'
import Panel from './components/Panel'

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [usuario, setUsuario] = useState(null)
  const [aviso, setAviso] = useState('')

  const entrar = (nuevoToken, nuevoUsuario) => {
    localStorage.setItem('token', nuevoToken)
    setAviso('')
    setUsuario(nuevoUsuario)
    setToken(nuevoToken)
  }

  const salir = useCallback((motivo = '') => {
    localStorage.removeItem('token')
    setAviso(motivo)
    setUsuario(null)
    setToken(null)
  }, [])

  // Al recargar la página queda el token, pero hay que volver a pedir el nombre.
  useEffect(() => {
    if (!token || usuario) return
    obtenerUsuario(token)
      .then(setUsuario)
      .catch((error) => {
        // Solo se cierra la sesión si la API rechazó el token, no por un corte de red.
        if (error.status === 401) salir('Tu sesión venció. Volvé a ingresar.')
      })
  }, [token, usuario, salir])

  if (!token) return <Ingreso aviso={aviso} onEntrar={entrar} />
  return <Panel token={token} usuario={usuario} onSalir={salir} />
}

export default App
