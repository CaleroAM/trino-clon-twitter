import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { validar, registrar } from '../auth'

function Login({ onLogin, modo = 'login' }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [nombre, setNombre] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const esRegistro = modo === 'registro'

  const handleSubmit = (e) => {
    e.preventDefault()
    try {
      if (!/^[a-z0-9_]{3,15}$/i.test(username)) throw new Error('El usuario debe tener de 3 a 15 letras, números o _')
      if (password.length < 4) throw new Error('La contraseña debe tener mínimo 4 caracteres')
      const user = esRegistro
        ? registrar({ username, password, nombre: nombre.trim() || username })
        : validar(username, password)
      onLogin(user)
      // regreso a donde quería entrar (ej. /profile) o al inicio
      navigate(location.state?.desde || '/', { replace: true })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form className="login" onSubmit={handleSubmit}>
      <h1>{esRegistro ? 'Crear cuenta' : 'Iniciar sesión'}</h1>
      {location.state?.desde && <p className="aviso">Necesitas iniciar sesión para ver esa página.</p>}
      {esRegistro && (
        <input type="text" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
      )}
      <input type="text" placeholder="Nombre de usuario" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && <p className="error">{error}</p>}
      <button type="submit">{esRegistro ? 'Registrarme' : 'Entrar'}</button>
      {esRegistro ? (
        <p>¿Ya tienes cuenta? <Link to="/login" state={location.state}>Inicia sesión</Link></p>
      ) : (
        <>
          <p>¿No tienes cuenta? <Link to="/registro" state={location.state}>Regístrate</Link></p>
          <p className="pista">Para probar: usuario <b>demo</b>, contraseña <b>1234</b></p>
        </>
      )}
    </form>
  )
}

export default Login
