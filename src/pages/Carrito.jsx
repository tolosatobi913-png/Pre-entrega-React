import { useCarrito } from '../contextos/CarritoContext'

export function Carrito() {
  const { items, eliminar, cambiarCantidad, vaciar, total } = useCarrito()

  if (!items.length) return <div className="panel"><h2>Carrito</h2><p>Tu carrito está vacío.</p></div>

  return (
    <section className="panel">
      <h2>Carrito</h2>
      {items.map((item) => (
        <article className="cartItem" key={item.id}>
          <img className="cartImage" src={item.image} alt={item.title} />
          <div className="cartInfo">
            <strong>{item.title}</strong>
            <span>${item.price.toLocaleString()}</span>
          </div>
          <input
            className="quantity"
            type="number"
            min="1"
            value={item.cantidad}
            onChange={(event) => cambiarCantidad(item.id, Number(event.target.value))}
            aria-label={`Cantidad de ${item.title}`}
          />
          <button type="button" className="danger" onClick={() => eliminar(item.id)}>Eliminar</button>
        </article>
      ))}
      <div className="cartActions">
        <strong>Total: ${total.toLocaleString()}</strong>
        <button type="button" className="danger" onClick={vaciar}>Vaciar carrito</button>
      </div>
    </section>
  )
}
