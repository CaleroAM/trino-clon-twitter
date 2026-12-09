import { useState } from 'react'
import { Link } from 'react-router-dom'
import Tweet from '../components/Tweet'

const MAX = 280

function Home({ user, tweets, onPublicar, onLike, onBorrar }) {
  const [texto, setTexto] = useState('')

  const publicar = (e) => {
    e.preventDefault()
    if (!texto.trim() || texto.length > MAX) return
    onPublicar(texto.trim())
    setTexto('')
  }

  return (
    <div>
      <h1>Inicio</h1>
      {user ? (
        <form className="nuevo-tweet" onSubmit={publicar}>
          <textarea placeholder={`¿Qué está pasando, ${user.nombre}?`} value={texto} onChange={(e) => setTexto(e.target.value)} />
          <div>
            <span className={texto.length > MAX ? 'excedido' : ''}>{MAX - texto.length}</span>
            <button type="submit" disabled={!texto.trim() || texto.length > MAX}>Trinar</button>
          </div>
        </form>
      ) : (
        <div className="aviso">
          <Link to="/login">Inicia sesión</Link> para publicar y dar likes.
        </div>
      )}

      {tweets.map((t) => (
        <Tweet key={t.id} tweet={t} user={user} onLike={onLike} onBorrar={onBorrar} />
      ))}
    </div>
  )
}

export default Home
