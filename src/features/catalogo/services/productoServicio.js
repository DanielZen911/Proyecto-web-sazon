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