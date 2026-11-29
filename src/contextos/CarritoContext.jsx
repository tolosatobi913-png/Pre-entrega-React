import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CarritoContext = createContext(null)

export function CarritoProvider({ children }) {
  const [items, setItems] = useState(() => {
    const guardado = localStorage.getItem('carrito')
    return guardado ? JSON.parse(guardado) : []
  })

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(items))
  }, [items])

  const agregar = (producto) => {
    setItems((actuales) => {
      const existente = actuales.find((item) => item.id === producto.id)
      if (existente) {
        return actuales.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item,
        )
      }
      return [...actuales, { ...producto, cantidad: 1 }]
    })
  }

  const eliminar = (id) => setItems((actuales) => actuales.filter((item) => item.id !== id))
  const cambiarCantidad = (id, cantidad) => {
    if (cantidad < 1) return
    setItems((actuales) =>
      actuales.map((item) => (item.id === id ? { ...item, cantidad } : item)),
    )
  }
  const vaciar = () => setItems([])
  const total = items.reduce((suma, item) => suma + item.price * item.cantidad, 0)
  const cantidad = items.reduce((suma, item) => suma + item.cantidad, 0)
  const value = useMemo(
    () => ({ items, agregar, eliminar, cambiarCantidad, vaciar, total, cantidad }),
    [items, total, cantidad],
  )

  return <CarritoContext.Provider value={value}>{children}</CarritoContext.Provider>
}

export function useCarrito() {
  const contexto = useContext(CarritoContext)
  if (!contexto) throw new Error('useCarrito debe usarse dentro de CarritoProvider')
  return contexto
}
