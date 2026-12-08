import axiosClient from '@/core/api/axiosClient'
import { PRESENTACIONES_SEMILLA } from '../data/presentaciones'
// ===== G1-CAT · Categorías · inicio (imports) =====
import { CATEGORIAS_SEMILLA } from '../data/categorias'
import {
  normalizarListadoCategorias,
  normalizarTextoUTF8,
} from '../utils/stringNormalizer'

let categoriasSesion = normalizarListadoCategorias(CATEGORIAS_SEMILLA)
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

  // ===== G1-PRE · Presentaciones · edición (HU 4.3) · inicio =====
  async buscarPresentacionPorId(id, listaActual = []) {
    const idBuscado = String(id ?? '').trim()
    if (!idBuscado) {
      throw new Error('Debes indicar el identificador de la presentación a consultar.')
    }

    const fuenteLocal =
      Array.isArray(listaActual) && listaActual.length > 0
        ? listaActual
        : PRESENTACIONES_SEMILLA

    const coincidenciaLocal = fuenteLocal.find(
      (item) =>
        String(item.id ?? '').trim() === idBuscado ||
        String(item.idPresentacion ?? '').trim() === idBuscado
    )

    try {
      const response = await axiosClient.get(
        `/presentaciones/${encodeURIComponent(idBuscado)}`
      )
      const data =
        response?.data && typeof response.data === 'object' ? response.data : null

      if (data && (data.id || data.idPresentacion || data.presentacion || data.nombrePresentacion)) {
        const respaldo = coincidenciaLocal ?? PRESENTACIONES_SEMILLA[0] ?? {}
        return {
          id: data.id ?? respaldo.id ?? idBuscado,
          idPresentacion: data.idPresentacion ?? data.id ?? respaldo.id ?? idBuscado,
          producto: data.producto ?? respaldo.producto ?? 'Producto Sazón',
          marca: data.marca ?? respaldo.marca ?? 'Sazón',
          logoMarca: data.logoMarca || respaldo.logoMarca || null,
          presentacion:
            data.presentacion ??
            data.nombrePresentacion ??
            respaldo.presentacion ??
            '',
          nombrePresentacion:
            data.nombrePresentacion ??
            data.presentacion ??
            respaldo.presentacion ??
            '',
          cantidad: Number(data.cantidad ?? data.pesoNeto ?? respaldo.cantidad ?? 0),
          pesoNeto: Number(data.pesoNeto ?? data.cantidad ?? respaldo.cantidad ?? 0),
          unidadMedida: data.unidadMedida ?? respaldo.unidadMedida ?? 'gramos',
          disponible:
            typeof data.disponible === 'boolean'
              ? data.disponible
              : Boolean(respaldo.disponible),
        }
      }
    } catch (error) {
      console.warn(
        `GET /presentaciones/${idBuscado} no disponible; cargando datos desde memoria/semilla:`,
        error?.response?.data?.message || error?.message
      )
    }

    if (!coincidenciaLocal) {
      return null
    }

    return {
      id: coincidenciaLocal.id ?? idBuscado,
      idPresentacion: coincidenciaLocal.idPresentacion ?? coincidenciaLocal.id ?? idBuscado,
      producto: coincidenciaLocal.producto ?? 'Producto Sazón',
      marca: coincidenciaLocal.marca ?? 'Sazón',
      logoMarca: coincidenciaLocal.logoMarca ?? null,
      presentacion:
        coincidenciaLocal.presentacion ?? coincidenciaLocal.nombrePresentacion ?? '',
      nombrePresentacion:
        coincidenciaLocal.nombrePresentacion ?? coincidenciaLocal.presentacion ?? '',
      cantidad: Number(coincidenciaLocal.cantidad ?? coincidenciaLocal.pesoNeto ?? 0),
      pesoNeto: Number(coincidenciaLocal.pesoNeto ?? coincidenciaLocal.cantidad ?? 0),
      unidadMedida: coincidenciaLocal.unidadMedida ?? 'gramos',
      disponible: Boolean(coincidenciaLocal.disponible),
    }
  },

  async actualizarPresentacion(id, payload, registroPrevio = {}) {
    const idObjetivo = String(id ?? payload?.id ?? payload?.idPresentacion ?? '').trim()
    const producto = String(
      payload?.producto ?? registroPrevio?.producto ?? 'Producto Sazón'
    ).trim()
    const marca = String(payload?.marca ?? registroPrevio?.marca ?? 'Sazón').trim()
    const presentacion = String(
      payload?.presentacion ?? payload?.nombrePresentacion ?? ''
    ).trim()
    const cantidad = Number(payload?.cantidad ?? payload?.pesoNeto)
    const unidadMedida = String(payload?.unidadMedida ?? 'gramos').trim() || 'gramos'
    const disponible =
      typeof payload?.disponible === 'boolean'
        ? payload.disponible
        : payload?.disponible === 'true'

    if (!idObjetivo) {
      throw new Error('No se encontró el identificador de la presentación a actualizar.')
    }

    if (!producto || !marca || !presentacion || Number.isNaN(cantidad) || cantidad <= 0) {
      throw new Error(
        'Completa producto, marca, nombre de presentación y una cantidad mayor a 0.'
      )
    }

    const cuerpoSolicitud = {
      id: idObjetivo,
      idPresentacion: idObjetivo,
      producto,
      marca,
      presentacion,
      nombrePresentacion: presentacion,
      cantidad,
      pesoNeto: cantidad,
      unidadMedida,
      disponible,
    }

    try {
      const response = await axiosClient.put(
        `/presentaciones/${encodeURIComponent(idObjetivo)}`,
        cuerpoSolicitud
      )
      const data =
        response?.data && typeof response.data === 'object' ? response.data : {}

      return {
        ...registroPrevio,
        id: data.id ?? idObjetivo,
        idPresentacion: data.idPresentacion ?? idObjetivo,
        producto: data.producto ?? producto,
        marca: data.marca ?? marca,
        logoMarca: data.logoMarca ?? registroPrevio?.logoMarca ?? null,
        presentacion: data.presentacion ?? data.nombrePresentacion ?? presentacion,
        nombrePresentacion: data.nombrePresentacion ?? data.presentacion ?? presentacion,
        cantidad: Number(data.cantidad ?? data.pesoNeto ?? cantidad),
        pesoNeto: Number(data.pesoNeto ?? data.cantidad ?? cantidad),
        unidadMedida: data.unidadMedida ?? unidadMedida,
        disponible:
          typeof data.disponible === 'boolean' ? data.disponible : disponible,
      }
    } catch (error) {
      console.warn(
        `PUT /presentaciones/${idObjetivo} rechazado o sin conexión; aplicando actualización local de respaldo:`,
        error?.response?.data?.message || error?.response?.data?.error || error?.message
      )

      return {
        ...registroPrevio,
        id: idObjetivo,
        idPresentacion: idObjetivo,
        producto,
        marca,
        logoMarca: registroPrevio?.logoMarca ?? null,
        presentacion,
        nombrePresentacion: presentacion,
        cantidad,
        pesoNeto: cantidad,
        unidadMedida,
        disponible,
      }
    }
  },
  // ===== G1-PRE · Presentaciones · edición (HU 4.3) · fin =====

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

        categoriasSesion = normalizarListadoCategorias(categoriasMapeadas)
        return [...categoriasSesion]
      }

      return [...categoriasSesion]
    } catch (error) {
      console.warn('Usando semilla local de categorías:', error.message)
      return [...categoriasSesion]
    }
  },

  async buscarCategoriaPorId(id) {
    const idNumerico = Number(id)

    if (!Number.isInteger(idNumerico) || idNumerico <= 0) {
      return null
    }

    try {
      const response = await axiosClient.get(`/categorias/${idNumerico}`)
      const item = response?.data

      if (item && (item.idCategoria !== undefined || item.id !== undefined)) {
        return {
          idCategoria: Number(item.idCategoria ?? item.id),
          nombreCategoria: normalizarTextoUTF8(
            item.nombreCategoria ?? item.nombre ?? ''
          ),
          descripcion: normalizarTextoUTF8(item.descripcion ?? ''),
          activa: typeof item.activa === 'boolean' ? item.activa : true,
        }
      }
    } catch {
      // Si la API remota no responde o retorna 404, se consulta el respaldo en sesión
    }

    const encontrada = categoriasSesion.find(
      (cat) => Number(cat.idCategoria) === idNumerico
    )

    if (!encontrada) {
      return null
    }

    return {
      ...encontrada,
      nombreCategoria: normalizarTextoUTF8(encontrada.nombreCategoria),
      descripcion: normalizarTextoUTF8(encontrada.descripcion || ''),
    }
  },

  async crearCategoria(nuevaCategoria) {
    const idNumerico = Number(nuevaCategoria?.idCategoria)
    const nombreLimpio = normalizarTextoUTF8(nuevaCategoria?.nombreCategoria)
    const descripcionLimpia = normalizarTextoUTF8(nuevaCategoria?.descripcion || '')

    if (!Number.isInteger(idNumerico) || idNumerico <= 0) {
      throw new Error('El identificador de la categoría (idCategoria) debe ser un número entero positivo.')
    }

    if (!nombreLimpio) {
      throw new Error('El nombre de la categoría (nombreCategoria) es obligatorio.')
    }

    const existeId = categoriasSesion.some(
      (cat) => Number(cat.idCategoria) === idNumerico
    )
    if (existeId) {
      throw new Error(`Ya existe una categoría registrada con el ID ${idNumerico}.`)
    }

    const existeNombre = categoriasSesion.some(
      (cat) =>
        normalizarTextoUTF8(cat.nombreCategoria).toLowerCase() ===
        nombreLimpio.toLowerCase()
    )
    if (existeNombre) {
      throw new Error(`La categoría "${nombreLimpio}" ya se encuentra registrada.`)
    }

    const registroNormalizado = {
      idCategoria: idNumerico,
      nombreCategoria: nombreLimpio,
      descripcion:
        descripcionLimpia ||
        `Línea corporativa de productos en la categoría ${nombreLimpio}.`,
      activa: true,
    }

    try {
      const response = await axiosClient.post('/categorias', registroNormalizado)
      const creada = response?.data?.idCategoria
        ? {
            ...registroNormalizado,
            ...response.data,
            nombreCategoria: normalizarTextoUTF8(
              response.data.nombreCategoria ?? registroNormalizado.nombreCategoria
            ),
          }
        : registroNormalizado

      categoriasSesion = [...categoriasSesion, creada]
      return creada
    } catch (error) {
      console.warn('Persistiendo nueva categoría en sesión local:', error.message)
      categoriasSesion = [...categoriasSesion, registroNormalizado]
      return registroNormalizado
    }
  },
  // ===== G1-CAT · Categorías · fin =====
}