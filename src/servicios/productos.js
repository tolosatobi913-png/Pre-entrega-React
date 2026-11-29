import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from 'firebase/firestore'
import { db } from '../componentes/firebase/config'

const productosCollection = collection(db, 'productos')

export async function obtenerProductos() {
  const snapshot = await getDocs(productosCollection)
  if (!snapshot.empty) {
    return snapshot.docs.map((documento) => normalizarProducto(documento.id, documento.data()))
  }

  // Permite que el catálogo siga disponible mientras todavía no se cargaron datos en Firestore.
  const response = await fetch('/data/productos.json')
  if (!response.ok) throw new Error(`Error al cargar productos: ${response.status}`)
  const productos = await response.json()
  return productos.map((producto) => ({
    id: String(producto.id),
    title: producto.nombre,
    price: Number(producto.precio),
    description: producto.descripcion,
    image: producto.imagen,
  }))
}

export async function obtenerProducto(id) {
  const snapshot = await getDoc(doc(db, 'productos', id))
  return snapshot.exists() ? normalizarProducto(snapshot.id, snapshot.data()) : null
}

export function agregarProducto(producto) {
  return addDoc(productosCollection, {
    ...producto,
    precio: Number(producto.precio),
  })
}

export function actualizarProducto(id, producto) {
  return updateDoc(doc(db, 'productos', id), {
    ...producto,
    precio: Number(producto.precio),
  })
}

export function eliminarProducto(id) {
  return deleteDoc(doc(db, 'productos', id))
}

function normalizarProducto(id, producto) {
  return {
    id,
    title: producto.nombre,
    price: Number(producto.precio),
    description: producto.descripcion,
    image: producto.imagen,
    nombre: producto.nombre,
    precio: Number(producto.precio),
    categoria: producto.categoria || '',
    descripcion: producto.descripcion,
    imagen: producto.imagen,
  }
}
