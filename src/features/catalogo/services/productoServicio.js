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

  // ===== G1-PRE · Presentaciones · creación (HU 4.2) · inicio =====
  async crearPresentacion(payload) {
    const idPresentacion = String(payload?.idPresentacion ?? '').trim()
    const nombrePresentacion = String(payload?.nombrePresentacion ?? '').trim()
    const pesoNeto = Number(payload?.pesoNeto)
    const unidadMedida = String(payload?.unidadMedida ?? 'gramos').trim() || 'gramos'
    const disponible =
      typeof payload?.disponible === 'boolean'
        ? payload.disponible
        : payload?.disponible === 'true'

    if (!idPresentacion || !nombrePresentacion || Number.isNaN(pesoNeto) || pesoNeto <= 0) {
      throw new Error(
        'Debes ingresar idPresentacion, nombrePresentacion y un pesoNeto mayor a 0.'
      )
    }

    const respaldo = PRESENTACIONES_SEMILLA[0] ?? {}
    const cuerpoSolicitud = {
      idPresentacion,
      nombrePresentacion,
      pesoNeto,
      unidadMedida,
      disponible,
    }

    try {
      const response = await axiosClient.post('/presentaciones', cuerpoSolicitud)
      const data = response?.data && typeof response.data === 'object' ? response.data : {}

      return {
        id: data.id ?? data.idPresentacion ?? idPresentacion,
        idPresentacion: data.idPresentacion ?? idPresentacion,
        nombrePresentacion: data.nombrePresentacion ?? nombrePresentacion,
        pesoNeto: data.pesoNeto ?? pesoNeto,
        producto: data.producto ?? respaldo.producto ?? nombrePresentacion,
        marca: data.marca ?? respaldo.marca ?? 'Sazón',
        logoMarca: data.logoMarca || respaldo.logoMarca || null,
        presentacion: data.presentacion ?? data.nombrePresentacion ?? nombrePresentacion,
        cantidad: data.cantidad ?? data.pesoNeto ?? pesoNeto,
        unidadMedida: data.unidadMedida ?? unidadMedida,
        disponible:
          typeof data.disponible === 'boolean' ? data.disponible : disponible,
      }
    } catch (error) {
      console.warn(
        'POST /presentaciones rechazado o sin conexión; aplicando registro local de respaldo:',
        error?.response?.data?.message || error?.response?.data?.error || error?.message
      )

      return {
        id: idPresentacion,
        idPresentacion,
        nombrePresentacion,
        pesoNeto,
        producto: respaldo.producto ?? nombrePresentacion,
        marca: respaldo.marca ?? 'Sazón',
        logoMarca: respaldo.logoMarca || null,
        presentacion: nombrePresentacion,
        cantidad: pesoNeto,
        unidadMedida,
        disponible,
      }
    }
  },
  // ===== G1-PRE · Presentaciones · creación (HU 4.2) · fin =====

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