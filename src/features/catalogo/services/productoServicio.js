import axiosClient from '@/core/api/axiosClient'
import { PRESENTACIONES_SEMILLA } from '../data/presentaciones'
// ===== G1-CAT · Categorías · inicio (imports) =====
import { CATEGORIAS_SEMILLA } from '../data/categorias'
import { normalizarListadoCategorias } from '../utils/stringNormalizer'
// ===== G1-CAT · Categorías · fin (imports) =====

export const productoServicio = {
  async listarPresentaciones(params = {}) {
    try {
      const response = await axiosClient.get('/presentaciones', { params })
      const data = response.data

      if (Array.isArray(data) && data.length > 0) {
        return data.map((item, index) => {
          const respaldo = PRESENTACIONES_SEMILLA[index % PRESENTACIONES_SEMILLA.length]
          return {
            id: item.id ?? respaldo.id,
            producto: item.producto ?? respaldo.producto,
            marca: item.marca ?? respaldo.marca,
            logoMarca: item.logoMarca || respaldo.logoMarca,
            presentacion: item.presentacion ?? respaldo.presentacion,
            cantidad: item.cantidad ?? respaldo.cantidad,
            unidadMedida: item.unidadMedida ?? respaldo.unidadMedida,
            disponible:
              typeof item.disponible === 'boolean'
                ? item.disponible
                : respaldo.disponible,
          }
        })
      }

      return PRESENTACIONES_SEMILLA
    } catch (error) {
      console.warn('Usando semilla local de presentaciones:', error.message)
      return PRESENTACIONES_SEMILLA
    }
  },

  // ===== G1-CAT · Categorías · inicio =====
  async listarCategorias(params = {}) {
    try {
      const response = await axiosClient.get('/categorias', { params })
      const data = response.data

      if (Array.isArray(data) && data.length > 0) {
        const categoriasMapeadas = data.map((item, index) => {
          const respaldo = CATEGORIAS_SEMILLA[index % CATEGORIAS_SEMILLA.length]
          return {
            idCategoria: item.idCategoria ?? item.id ?? respaldo.idCategoria,
            nombreCategoria: item.nombreCategoria ?? item.nombre ?? respaldo.nombreCategoria,
            descripcion: item.descripcion ?? respaldo.descripcion,
            activa: typeof item.activa === 'boolean' ? item.activa : respaldo.activa,
          }
        })

        return normalizarListadoCategorias(categoriasMapeadas)
      }

      return normalizarListadoCategorias(CATEGORIAS_SEMILLA)
    } catch (error) {
      console.warn('Usando semilla local de categorías:', error.message)
      return normalizarListadoCategorias(CATEGORIAS_SEMILLA)
    }
  },
  // ===== G1-CAT · Categorías · fin =====
}