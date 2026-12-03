import axiosClient from '@/core/api/axiosClient'
import { PRODUCTOS_SEMILLA } from '../data/productos'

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

  async getCatalogo(params = {}) {
    return this.listarTodos(params)
  },
}