import { useEffect, useState } from 'react'
import { catalogoService } from '../services/catalogoService'

export function useProductoDetalle(id) {
  const [producto, setProducto] = useState(null)
  const [recetas, setRecetas] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return

    let isMounted = true

    const cargarDetalle = async () => {
      try {
        setIsLoading(true)
        setError(null)

        const [productoData, recetasData] = await Promise.all([
          catalogoService.buscarPorId(id),
          catalogoService.listarRecetasPorProducto(id),
        ])

        if (isMounted) {
          setProducto(productoData)
          setRecetas(Array.isArray(recetasData) ? recetasData : [])
        }
      } catch (err) {
        if (isMounted) {
          setProducto(null)
          setRecetas([])
          setError(err?.message || 'No fue posible cargar la ficha del producto.')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    cargarDetalle()

    return () => {
      isMounted = false
    }
  }, [id])

  return {
    producto,
    recetas,
    isLoading,
    error,
  }
}