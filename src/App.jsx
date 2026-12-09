import { useState, useEffect } from 'react'
import { HashRouter as Router, Routes, Route, Navigate, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Login from './pages/Login'
import RutaProtegida from './components/RutaProtegida'
import { sesionGuardada, guardarSesion, borrarSesion } from './auth'

const tweetsIniciales = [
  { id: 2, autor: 'demo', nombre: 'Usuario Demo', texto: 'Probando mi clon de Twitter hecho con React 🐦', fecha: '2026-12-01T18:20:00', likes: [] },
  { id: 1, autor: 'devf', nombre: 'DEV.F', texto: '¡Bienvenidos a Trino! Inicia sesión para publicar.', fecha: '2026-12-01T12:00:00', likes: ['demo'] },
]

const App = () => {
  // leo la sesión guardada al iniciar para no parpadear al login
  const [user, setUser] = useState(sesionGuardada)
  const [tweets, setTweets] = useState(() => JSON.parse(localStorage.getItem('tweets')) || tweetsIniciales)

  useEffect(() => {
    localStorage.setItem('tweets', JSON.stringify(tweets))
  }, [tweets])

  const login = (userData) => {
    setUser(userData)
    guardarSesion(userData)
  }

  const logout = () => {
    setUser(null)
    borrarSesion()
  }

  const publicar = (texto) => {
    const nuevo = { id: Date.now(), autor: user.username, nombre: user.nombre, texto, fecha: new Date().toISOString(), likes: [] }
    setTweets([nuevo, ...tweets])
  }

  const darLike = (id) => {
    if (!user) return
    setTweets(tweets.map((t) => {
      if (t.id !== id) return t
      const ya = t.likes.includes(user.username)
      return { ...t, likes: ya ? t.likes.filter((u) => u !== user.username) : [...t.likes, user.username] }
    }))
  }

  const borrar = (id) => setTweets(tweets.filter((t) => t.id !== id || t.autor !== user?.username))

  const props = { user, tweets, onLike: darLike, onBorrar: borrar }

  return (
    <Router>
      <div className="layout">
        <aside>
          <div className="logo">🐦 Trino</div>
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/profile">Perfil</NavLink>
          {user ? (
            <div className="sesion">
              <span>@{user.username}</span>
              <button className="secundario" onClick={logout}>Salir</button>
            </div>
          ) : (
            <NavLink to="/login">Iniciar sesión</NavLink>
          )}
        </aside>
        <main>
          <Routes>
            {/* si ya iniciaste sesión no tiene caso ver el login */}
            <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login onLogin={login} />} />
            <Route path="/registro" element={user ? <Navigate to="/" replace /> : <Login onLogin={login} modo="registro" />} />
            <Route path="/" element={<Home {...props} onPublicar={publicar} />} />
            <Route
              path="/profile"
              element={
                <RutaProtegida user={user}>
                  <Profile {...props} logout={logout} />
                </RutaProtegida>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
