import { useCallback, useEffect, useState } from 'react'
import { productoServicio } from '@/features/catalogo/services/productoServicio'

/**
 * Custom Hook para gestionar el listado, creación y consulta por ID de categorías de productos.
 * Encapsula estados de carga, creación, detalle, errores y manejo de registros inexistentes (null).
 *
 * @returns {{
 *   categorias: Array<{ idCategoria: number, nombreCategoria: string, descripcion?: string, activa?: boolean }>,
 *   isLoading: boolean,
 *   isCreating: boolean,
 *   error: string | null,
 *   isEmpty: boolean,
 *   categoriaSeleccionadaId: number | null,
 *   categoriaDetalle: { idCategoria: number, nombreCategoria: string, descripcion?: string, activa?: boolean } | null,
 *   isLoadingDetalle: boolean,
 *   errorDetalle: string | null,
 *   recargarCategorias: () => Promise<void>,
 *   crearCategoria: (nuevaCategoria: { idCategoria: number | string, nombreCategoria: string, descripcion?: string }) => Promise<object>,
 *   consultarCategoriaPorId: (id: number | string) => Promise<object | null>,
 *   limpiarDetalle: () => void
 * }}
 */
export function useCategorias() {
  const [categorias, setCategorias] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [error, setError] = useState(null)

  const [categoriaSeleccionadaId, setCategoriaSeleccionadaId] = useState(null)
  const [categoriaDetalle, setCategoriaDetalle] = useState(null)
  const [isLoadingDetalle, setIsLoadingDetalle] = useState(false)
  const [errorDetalle, setErrorDetalle] = useState(null)

  const cargarCategorias = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const data = await productoServicio.listarCategorias()
      setCategorias(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err?.message || 'No fue posible cargar las categorías del catálogo.')
      setCategorias([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    cargarCategorias()
  }, [cargarCategorias])

  const crearCategoria = useCallback(async (nuevaCategoria) => {
    setIsCreating(true)

    try {
      const categoriaCreada = await productoServicio.crearCategoria(nuevaCategoria)
      setCategorias((prevCategorias) => [...prevCategorias, categoriaCreada])
      return categoriaCreada
    } finally {
      setIsCreating(false)
    }
  }, [])

  const consultarCategoriaPorId = useCallback(
    async (id) => {
      const idNumerico = Number(id)

      if (categoriaSeleccionadaId !== null && Number(categoriaSeleccionadaId) === idNumerico) {
        setCategoriaSeleccionadaId(null)
        setCategoriaDetalle(null)
        setErrorDetalle(null)
        return null
      }

      setCategoriaSeleccionadaId(idNumerico)
      setIsLoadingDetalle(true)
      setErrorDetalle(null)

      try {
        const detalle = await productoServicio.buscarCategoriaPorId(idNumerico)

        if (!detalle) {
          setCategoriaDetalle(null)
          setErrorDetalle(`No se encontró ninguna categoría asociada al identificador #${idNumerico}.`)
          return null
        }

        setCategoriaDetalle(detalle)
        return detalle
      } catch (err) {
        setCategoriaDetalle(null)
        setErrorDetalle(
          err?.message || 'No fue posible consultar el detalle de la categoría.'
        )
        return null
      } finally {
        setIsLoadingDetalle(false)
      }
    },
    [categoriaSeleccionadaId]
  )

  const limpiarDetalle = useCallback(() => {
    setCategoriaSeleccionadaId(null)
    setCategoriaDetalle(null)
    setErrorDetalle(null)
  }, [])

  const isEmpty = !isLoading && !error && categorias.length === 0

  return {
    categorias,
    isLoading,
    isCreating,
    error,
    isEmpty,
    categoriaSeleccionadaId,
    categoriaDetalle,
    isLoadingDetalle,
    errorDetalle,
    recargarCategorias: cargarCategorias,
    crearCategoria,
    consultarCategoriaPorId,
    limpiarDetalle,
  }
}