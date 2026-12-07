import axiosClient from '@/core/api/axiosClient'
import { PRODUCTOS_SEMILLA } from '../data/productos'

const RECETAS_RELACIONADAS_FALLBACK = [
  {
    id: 'rec-101',
    productoId: 1,
    titulo: 'Tiramisú Clásico con Café Sello Rojo',
    tiempoPreparacion: '35 min',
    dificultad: 'Media',
  },
  {
    id: 'rec-102',
    productoId: 2,
    titulo: 'Brownies Melcochudos de Chocolatina Jet',
    tiempoPreparacion: '40 min',
    dificultad: 'Fácil',
  },
  {
    id: 'rec-103',
    productoId: 3,
    titulo: 'Cheesecake Frío de Fresa y Galletas Festival',
    tiempoPreparacion: '25 min',
    dificultad: 'Fácil',
  },
  {
    id: 'rec-104',
    productoId: 4,
    titulo: 'Spaghetti Doria a la Boloñesa Tradicional',
    tiempoPreparacion: '30 min',
    dificultad: 'Fácil',
  },
  {
    id: 'rec-105',
    productoId: 5,
    titulo: 'Arroz Paisa Rápido con Salchicha Zenú',
    tiempoPreparacion: '25 min',
    dificultad: 'Fácil',
  },
  {
    id: 'rec-106',
    productoId: 6,
    titulo: 'Carlota Cremosa con Colección de postres con piña',
    tiempoPreparacion: '30 min',
    dificultad: 'Fácil',
  },
]

export const catalogoService = {
  async listarTodos(params = {}) {
    try {
      const response = await axiosClient.get('/catalogo', { params })
      const data = response.data
      return Array.isArray(data) && data.length > 0 ? data : PRODUCTOS_SEMILLA
    } catch (error) {
      console.warn('Usando semilla local de productos:', error.message)
      return PRODUCTOS_SEMILLA
    }
  },

  async buscarPorId(id) {
    try {
      const response = await axiosClient.get(`/catalogo/${id}`)
      if (response.data && response.data.id) {
        return response.data
      }
    } catch (error) {
      console.warn(`Consultando producto ${id} desde semilla local:`, error.message)
    }

    const productoEncontrado = PRODUCTOS_SEMILLA.find(
      (producto) => String(producto.id) === String(id),
    )

    if (!productoEncontrado) {
      throw new Error(`No se encontró el producto con ID ${id}.`)
    }

    return productoEncontrado
  },

  async listarRecetasPorProducto(productoId) {
    try {
      const response = await axiosClient.get('/recetario', {
        params: { productoId },
      })
      if (Array.isArray(response.data)) {
        return response.data
      }
    } catch (error) {
      console.warn(
        `Usando recetas de respaldo para producto ${productoId}:`,
        error.message,
      )
    }

    return RECETAS_RELACIONADAS_FALLBACK.filter(
      (receta) => String(receta.productoId) === String(productoId),
    )
  },

  async getCatalogo(params = {}) {
    return this.listarTodos(params)
  },
}