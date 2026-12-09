import Tweet from '../components/Tweet'

function Profile({ user, tweets, onLike, onBorrar, logout }) {
  const misTweets = tweets.filter((t) => t.autor === user.username)
  const likesRecibidos = misTweets.reduce((total, t) => total + t.likes.length, 0)

  return (
    <div>
      <div className="perfil">
        <div className="avatar grande">{user.nombre[0].toUpperCase()}</div>
        <div>
          <h1>{user.nombre}</h1>
          <p>@{user.username}</p>
          <p>{misTweets.length} trinos · {likesRecibidos} likes recibidos</p>
        </div>
        <button className="secundario" onClick={logout}>Cerrar sesión</button>
      </div>
      <h3>Mis trinos</h3>
      {misTweets.length === 0 && <p className="vacio">Todavía no publicas nada.</p>}
      {misTweets.map((t) => (
        <Tweet key={t.id} tweet={t} user={user} onLike={onLike} onBorrar={onBorrar} />
      ))}
    </div>
  )
}

export default Profile
