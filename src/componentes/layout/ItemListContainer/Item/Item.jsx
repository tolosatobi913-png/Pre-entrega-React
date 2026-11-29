import { Link } from 'react-router-dom';

export function Item({ producto }) {
    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '5px' }}>
            <h3>{producto.nombre}</h3>
            <p>Precio: ${producto.precio}</p>
            <Link to={`/productos/${producto.id}`}>Ver Detalles</Link>
        </div>
    );
}
    
    
    
    