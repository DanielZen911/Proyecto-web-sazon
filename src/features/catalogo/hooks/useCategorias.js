import { useCallback, useEffect, useState } from 'react'
import { productoServicio } from '@/features/catalogo/services/productoServicio'

/**
 * Custom Hook para gestionar la carga asíncrona de categorías de productos.
 * Encapsula los estados de carga, error y lista vacía sin acoplar la vista al servicio.
 *
 * @returns {{
 *   categorias: Array<{ idCategoria: number, nombreCategoria: string, descripcion?: string, activa?: boolean }>,
 *   isLoading: boolean,
 *   error: string | null,
 *   isEmpty: boolean,
 *   recargarCategorias: () => Promise<void>
 * }}
 */
export function useCategorias() {
  const [categorias, setCategorias] = useState([])
  const [isLoading, setIsLoading] = useState(true)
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

  const isEmpty = !isLoading && !error && categorias.length === 0

  return {
    categorias,
    isLoading,
    error,
    isEmpty,
    recargarCategorias: cargarCategorias,
  }
}