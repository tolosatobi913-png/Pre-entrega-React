import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import styles from '../layout.module.css'
import { obtenerProducto, obtenerProductos } from '../../../servicios/productos'
import { useCarrito } from '../../../contextos/CarritoContext'

function ItemDetailContainer() {
  const { id } = useParams()
  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const { agregar } = useCarrito()

  useEffect(() => {
    setCargando(true)
    obtenerProducto(id)
      .then((encontrado) => encontrado
        ? setProducto(encontrado)
        : obtenerProductos().then((data) => setProducto(data.find((item) => item.id === id) || null)))
      .catch((error) => {
        console.error('Error al cargar producto:', error)
        setError('No se pudo cargar el producto.')
      })
      .finally(() => setCargando(false))
  }, [id])

  if (cargando) return <p>Cargando producto...</p>
  if (error) return <p className="error">{error}</p>
  if (!producto) return <p>Producto no encontrado.</p>

  return (
    <div className={styles.detail}>
      <img src={producto.image} alt={producto.title} className={styles.detailImage} />
      <h2 className={styles.title}>{producto.title}</h2>
      <p>{producto.description}</p>
      <p className={styles.price}>$ {producto.price.toLocaleString()}</p>
      <button type="button" onClick={() => agregar(producto)}>Agregar al carrito</button>
      <Link to='/productos' className={styles.backLink}>Volver al catálogo</Link>
    </div>
  )
}

export default ItemDetailContainer
