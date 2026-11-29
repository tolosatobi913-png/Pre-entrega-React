import { useState } from 'react';
import { agregarProducto } from '../../../servicios/productos';

export function FormularioProducto({ onProductoAgregado }) {
  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    categoria: '',
    descripcion: '',
    imagen: ''
  });

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  // Manejador para actualizar el estado local a medida que el usuario escribe
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // 1. Validaciones básicas requeridas por la consigna
    if (!formData.nombre.trim()) {
      alert('El nombre del producto es obligatorio.');
      return;
    }
    if (Number(formData.precio) <= 0 || isNaN(formData.precio)) {
      alert('El precio debe ser un número mayor a cero.');
      return;
    }

    setCargando(true);

    try {
      // 2. Apuntamos a la colección "productos" en Firestore
      // 3. Guardamos el nuevo documento en Firestore
      const docCreado = await agregarProducto({
        nombre: formData.nombre,
        categoria: formData.categoria,
        descripcion: formData.descripcion,
        imagen: formData.imagen || 'https://via.placeholder.com/150',
        precio: formData.precio,
      });

      alert(`¡Producto creado con éxito! ID: ${docCreado.id}`);

      // 4. Limpiamos el formulario
      setFormData({
        nombre: '',
        precio: '',
        categoria: '',
        descripcion: '',
        imagen: ''
      });

      // 5. Avisamos al componente padre para refrescar la lista si corresponde
      if (onProductoAgregado) {
        onProductoAgregado();
      }
    } catch (error) {
      console.error('Error al agregar el producto:', error);
      const mensajes = {
        'permission-denied': 'Firebase rechazó la escritura. Actualiza las reglas de Firestore.',
        'unauthenticated': 'Debes iniciar sesión antes de agregar productos.',
        'unavailable': 'Firestore no está disponible. Revisa tu conexión.',
        'invalid-argument': 'Los datos del producto no son válidos.',
      };
      setError(mensajes[error.code] || `No se pudo guardar el producto: ${error.code || error.message}`);
    } finally {
      setCargando(false);
    }
  };


  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '400px',
        margin: '0 auto'
      }}
    >
      <h3>Agregar Nuevo Producto</h3>
      {error && <p className="error">{error}</p>}

      <div style={{ marginBottom: '10px' }}>
        <label>Nombre</label>
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          style={{ width: '100%', padding: '8px' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>Precio ($)</label>
        <input
          type="number"
          name="precio"
          value={formData.precio}
          onChange={handleChange}
          style={{ width: '100%', padding: '8px' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>Categoría</label>
        <input
          type="text"
          name="categoria"
          value={formData.categoria}
          onChange={handleChange}
          style={{ width: '100%', padding: '8px' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>URL de imagen</label>
        <input
          type="text"
          name="imagen"
          value={formData.imagen}
          onChange={handleChange}
          placeholder="https://example.com/imagen.jpg"
          style={{ width: '100%', padding: '8px' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>Descripción</label>
        <textarea
          name="descripcion"
          value={formData.descripcion}
          onChange={handleChange}
          style={{ width: '100%', padding: '8px' }}
        />
      </div>

      <button
        type="submit"
        disabled={cargando}
        style={{
          padding: '10px',
          backgroundColor: '#007BFF',
          color: '#fff',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        {cargando ? 'Guardando en Firestore...' : 'Agregar Producto'}
      </button>
    </form>
  );
}   