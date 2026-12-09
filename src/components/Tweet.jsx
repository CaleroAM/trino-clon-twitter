function Tweet({ tweet, user, onLike, onBorrar }) {
  const meGusta = user && tweet.likes.includes(user.username)
  const esMio = user && tweet.autor === user.username

  return (
    <article className="tweet">
      <div className="avatar">{tweet.nombre[0].toUpperCase()}</div>
      <div className="contenido">
        <header>
          <strong>{tweet.nombre}</strong> <span>@{tweet.autor} · {new Date(tweet.fecha).toLocaleString()}</span>
        </header>
        <p>{tweet.texto}</p>
        <footer>
          <button
            className={`like ${meGusta ? 'activo' : ''}`}
            onClick={() => onLike(tweet.id)}
            disabled={!user}
            title={user ? '' : 'Inicia sesión para dar like'}
          >
            {meGusta ? '♥' : '♡'} {tweet.likes.length}
          </button>
          {esMio && <button className="borrar" onClick={() => onBorrar(tweet.id)}>Borrar</button>}
        </footer>
      </div>
    </article>
  )
}

export default Tweet
