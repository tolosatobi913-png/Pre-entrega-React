import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contextos/AuthContext'

export function Login() {
  const { usuario, iniciarSesion } = useAuth()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  if (usuario) return <Navigate to={location.state?.from?.pathname || '/perfil'} replace />

  const enviar = async (evento) => {
    evento.preventDefault()
    setError('')
    setCargando(true)
    try {
      await iniciarSesion(email, password)
    } catch (error) {
      setError('No se pudo iniciar sesión. Revisa tus datos.')
      console.error(error)
    } finally {
      setCargando(false)
    }
  }

  return (
    <form className="authForm" onSubmit={enviar}>
      <h2>Iniciar sesión</h2>
      {error && <p className="error">{error}</p>}
      <input type="email" placeholder="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit" disabled={cargando}>{cargando ? 'Ingresando...' : 'Ingresar'}</button>
      <p>¿No tienes cuenta? <Link to="/registro">Crear cuenta</Link></p>
    </form>
  )
}
