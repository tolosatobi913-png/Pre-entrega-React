import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth } from '../componentes/firebase/config'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(
    () =>
      onAuthStateChanged(auth, (usuarioActual) => {
        setUsuario(usuarioActual)
        setCargando(false)
      }),
    [],
  )

  const registrar = async (nombre, email, password) => {
    const credencial = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(credencial.user, { displayName: nombre })
    setUsuario({ ...credencial.user, displayName: nombre })
  }

  const iniciarSesion = (email, password) =>
    signInWithEmailAndPassword(auth, email, password)

  const cerrarSesion = () => signOut(auth)
  const value = useMemo(
    () => ({ usuario, cargando, registrar, iniciarSesion, cerrarSesion }),
    [usuario, cargando],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const contexto = useContext(AuthContext)
  if (!contexto) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return contexto
}
