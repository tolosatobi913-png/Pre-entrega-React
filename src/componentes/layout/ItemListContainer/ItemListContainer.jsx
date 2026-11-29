import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from '../layout.module.css'
import { obtenerProductos } from '../../../servicios/productos'
import { useCarrito } from '../../../contextos/CarritoContext'

function ItemListContainer() {
  const [productos, setProductos] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [pagina, setPagina] = useState(1)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const { agregar } = useCarrito()
  const porPagina = 6

  useEffect(() => {
    setCargando(true)
    obtenerProductos()
      .then((data) => setProductos(data))
      .catch((error) => {
        console.error('Error al cargar productos:', error)
        setError('No se pudo cargar el catálogo.')
      })
      .finally(() => setCargando(false))
  }, [])

  const filtrados = productos.filter((producto) =>
    `${producto.title} ${producto.description} ${producto.categoria || ''}`
      .toLowerCase()
      .includes(busqueda.toLowerCase().trim()),
  )
  const paginas = Math.max(1, Math.ceil(filtrados.length / porPagina))
  const visibles = filtrados.slice((pagina - 1) * porPagina, pagina * porPagina)

  useEffect(() => setPagina(1), [busqueda])

  if (cargando) return <p>Cargando productos...</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div>
      <h2>Catálogo de productos</h2>
      <input
        className={styles.search}
        type="search"
        placeholder="Buscar productos..."
        value={busqueda}
        onChange={(event) => setBusqueda(event.target.value)}
      />
      <div className={styles.grid}>
        {visibles.map((producto) => (
          <article key={producto.id} className={styles.card}>
            <img src={producto.image} alt={producto.title} className={styles.image} />
            <div className={styles.cardBody}>
              <h3>{producto.title}</h3>
              <p className={styles.price}>$ {producto.price.toLocaleString()}</p>
              <Link to={`/productos/${producto.id}`}>Ver detalle</Link>
              <button type="button" onClick={() => agregar(producto)}>
                Agregar al carrito
              </button>
            </div>
          </article>
        ))}
      </div>
      {!visibles.length && <p>No se encontraron productos.</p>}
      {paginas > 1 && (
        <div className={styles.pagination}>
          <button type="button" disabled={pagina === 1} onClick={() => setPagina(pagina - 1)}>Anterior</button>
          <span>Página {pagina} de {paginas}</span>
          <button type="button" disabled={pagina === paginas} onClick={() => setPagina(pagina + 1)}>Siguiente</button>
        </div>
      )}
    </div>
  )
}

export default ItemListContainer