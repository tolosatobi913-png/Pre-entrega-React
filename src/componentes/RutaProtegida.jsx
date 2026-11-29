import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contextos/AuthContext'

export function RutaProtegida({ children }) {
  const { usuario, cargando } = useAuth()
  const location = useLocation()

  if (cargando) return <p>Cargando sesión...</p>
  if (!usuario) return <Navigate to="/login" replace state={{ from: location }} />
  return children
}
