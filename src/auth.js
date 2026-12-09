// Autenticación SIMULADA con localStorage (no es segura, solo para practicar)
const USUARIOS = 'trino_usuarios'
const SESION = 'user'

const leerUsuarios = () => JSON.parse(localStorage.getItem(USUARIOS)) || [{ username: 'demo', password: '1234', nombre: 'Usuario Demo' }]

export function registrar({ username, password, nombre }) {
  const usuarios = leerUsuarios()
  if (usuarios.some((u) => u.username === username)) {
    throw new Error('Ese usuario ya existe')
  }
  usuarios.push({ username, password, nombre })
  localStorage.setItem(USUARIOS, JSON.stringify(usuarios))
  return { username, nombre }
}

export function validar(username, password) {
  const u = leerUsuarios().find((u) => u.username === username && u.password === password)
  if (!u) throw new Error('Usuario o contraseña incorrectos')
  return { username: u.username, nombre: u.nombre }
}

export const sesionGuardada = () => JSON.parse(localStorage.getItem(SESION))
export const guardarSesion = (user) => localStorage.setItem(SESION, JSON.stringify(user))
export const borrarSesion = () => localStorage.removeItem(SESION)
