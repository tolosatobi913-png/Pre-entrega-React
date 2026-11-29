import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contextos/AuthContext'

export function Registro() {
  const { registrar } = useAuth()
  const navigate = useNavigate()
  const [datos, setDatos] = useState({ nombre: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const enviar = async (evento) => {
    evento.preventDefault()
    setError('')
    setCargando(true)
    try {
      await registrar(datos.nombre, datos.email, datos.password)
      navigate('/perfil')
    } catch (errorAutenticacion) {
      const mensajes = {
        'auth/email-already-in-use': 'Ese correo ya está registrado.',
        'auth/invalid-email': 'El correo electrónico no es válido.',
        'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
        'auth/operation-not-allowed': 'Habilita Email/Password en Firebase Authentication.',
        'auth/network-request-failed': 'No hay conexión con Firebase. Revisa tu conexión.',
        'auth/unauthorized-domain': 'Este dominio no está autorizado en Firebase Authentication.',
      }
      setError(mensajes[errorAutenticacion.code] || 'No se pudo crear la cuenta.')
      console.error(errorAutenticacion)
    } finally {
      setCargando(false)
    }
  }

  return (
    <form className="authForm" onSubmit={enviar}>
      <h2>Crear cuenta</h2>
      {error && <p className="error">{error}</p>}
      <input placeholder="Nombre" value={datos.nombre} onChange={(e) => setDatos({ ...datos, nombre: e.target.value })} required />
      <input type="email" placeholder="Correo electrónico" value={datos.email} onChange={(e) => setDatos({ ...datos, email: e.target.value })} required />
      <input type="password" minLength="6" placeholder="Contraseña" value={datos.password} onChange={(e) => setDatos({ ...datos, password: e.target.value })} required />
      <button type="submit" disabled={cargando}>{cargando ? 'Creando cuenta...' : 'Registrarme'}</button>
      <p>¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link></p>
    </form>
  )
}
