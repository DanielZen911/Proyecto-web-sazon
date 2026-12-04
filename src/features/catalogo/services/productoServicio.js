import axiosClient from '@/core/api/axiosClient'
import { PRESENTACIONES_SEMILLA } from '../data/presentaciones'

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
}