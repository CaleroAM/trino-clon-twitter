import { Navigate, useLocation } from 'react-router-dom'

// si no hay usuario te manda al login y recuerda a dónde querías ir
function RutaProtegida({ user, children }) {
  const location = useLocation()
  if (!user) {
    return <Navigate to="/login" replace state={{ desde: location.pathname }} />
  }
  return children
}

export default RutaProtegida
