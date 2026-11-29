import { useEffect, useState } from 'react'
import { FormularioProducto } from '../componentes/layout/FormularioProducto/FormularioProducto'
import {
  actualizarProducto,
  eliminarProducto,
  obtenerProductos,
} from '../servicios/productos'

const vacio = { nombre: '', precio: '', categoria: '', descripcion: '', imagen: '' }

export function GestionProductos() {
  const [productos, setProductos] = useState([])
  const [editando, setEditando] = useState(null)
  const [formulario, setFormulario] = useState(vacio)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const cargar = async () => {
    setCargando(true)
    setError('')
    try {
      setProductos(await obtenerProductos())
    } catch (error) {
      console.error(error)
      setError(describirErrorFirestore(error, 'No se pudieron leer los productos'))
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargar()
  }, [])

  const comenzarEdicion = (producto) => {
    setEditando(producto.id)
    setFormulario({
      nombre: producto.title,
      precio: String(producto.price),
      categoria: producto.categoria || '',
      descripcion: producto.description,
      imagen: producto.image,
    })
  }

  const actualizar = async (evento) => {
    evento.preventDefault()
    if (!formulario.nombre.trim()) {
      setError('El nombre es obligatorio.')
      return
    }
    if (Number(formulario.precio) <= 0 || Number.isNaN(Number(formulario.precio))) {
      setError('El precio debe ser mayor que cero.')
      return
    }
    try {
      await actualizarProducto(editando, formulario)
      setEditando(null)
      setFormulario(vacio)
      await cargar()
    } catch (error) {
      console.error(error)
      setError(describirErrorFirestore(error, 'No se pudo actualizar el producto'))
    }
  }

  const borrar = async (producto) => {
    if (!window.confirm(`¿Eliminar "${producto.title}"?`)) return
    try {
      await eliminarProducto(producto.id)
      await cargar()
    } catch (error) {
      console.error(error)
      setError(describirErrorFirestore(error, 'No se pudo eliminar el producto'))
    }
  }

  return (
    <section className="panel">
      <h2>Gestión de productos</h2>
      {error && <p className="error">{error}</p>}
      <FormularioProducto onProductoAgregado={cargar} />

      {editando && (
        <form className="authForm editForm" onSubmit={actualizar}>
          <h3>Editar producto</h3>
          <input placeholder="Nombre" value={formulario.nombre} onChange={(e) => setFormulario({ ...formulario, nombre: e.target.value })} />
          <input type="number" min="1" placeholder="Precio" value={formulario.precio} onChange={(e) => setFormulario({ ...formulario, precio: e.target.value })} />
          <input placeholder="Categoría" value={formulario.categoria} onChange={(e) => setFormulario({ ...formulario, categoria: e.target.value })} />
          <input placeholder="Imagen" value={formulario.imagen} onChange={(e) => setFormulario({ ...formulario, imagen: e.target.value })} />
          <textarea placeholder="Descripción" value={formulario.descripcion} onChange={(e) => setFormulario({ ...formulario, descripcion: e.target.value })} />
          <button type="submit">Guardar cambios</button>
          <button type="button" className="secondary" onClick={() => setEditando(null)}>Cancelar</button>
        </form>
      )}

      {cargando ? (
        <p>Cargando productos...</p>
      ) : (
        <div className="adminList">
          {productos.map((producto) => (
            <article className="adminItem" key={producto.id}>
              <img src={producto.image} alt={producto.title} />
              <div>
                <strong>{producto.title}</strong>
                <span>${producto.price.toLocaleString()}</span>
              </div>
              <button type="button" onClick={() => comenzarEdicion(producto)}>Editar</button>
              <button type="button" className="danger" onClick={() => borrar(producto)}>Eliminar</button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

function describirErrorFirestore(error, accion) {
  const causas = {
    'permission-denied': 'Firestore denegó el acceso. Revisa las reglas de la colección productos.',
    unauthenticated: 'La sesión ya no es válida. Vuelve a iniciar sesión.',
    unavailable: 'Firestore no está disponible. Comprueba tu conexión e inténtalo otra vez.',
    'failed-precondition': 'La base de datos de Firestore no está configurada correctamente.',
  }
  const causa = causas[error.code] || error.message || 'Error desconocido.'
  return `${accion}: ${causa} (${error.code || 'sin código'}).`
}
