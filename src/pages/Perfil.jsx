import { useAuth } from '../contextos/AuthContext'

export function Perfil() {
  const { usuario, cerrarSesion } = useAuth()
  return (
    <section className="panel">
      <h2>Mi perfil</h2>
      <p><strong>Nombre:</strong> {usuario?.displayName || 'Usuario'}</p>
      <p><strong>Correo:</strong> {usuario?.email}</p>
      <button type="button" onClick={cerrarSesion}>Cerrar sesión</button>
    </section>
  )
}
