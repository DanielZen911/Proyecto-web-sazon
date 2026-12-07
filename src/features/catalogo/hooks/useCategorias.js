import { useCallback, useEffect, useState } from 'react'
import { productoServicio } from '@/features/catalogo/services/productoServicio'

/**
 * Custom Hook para gestionar el listado y creación asíncrona de categorías de productos.
 * Encapsula estados de carga, creación, error y actualización inmutable de la lista.
 *
 * @returns {{
 *   categorias: Array<{ idCategoria: number, nombreCategoria: string, descripcion?: string, activa?: boolean }>,
 *   isLoading: boolean,
 *   isCreating: boolean,
 *   error: string | null,
 *   isEmpty: boolean,
 *   recargarCategorias: () => Promise<void>,
 *   crearCategoria: (nuevaCategoria: { idCategoria: number | string, nombreCategoria: string, descripcion?: string }) => Promise<object>
 * }}
 */
export function useCategorias() {
  const [categorias, setCategorias] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [error, setError] = useState(null)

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

  const isEmpty = !isLoading && !error && categorias.length === 0

  return {
    categorias,
    isLoading,
    isCreating,
    error,
    isEmpty,
    recargarCategorias: cargarCategorias,
    crearCategoria,
  }
}