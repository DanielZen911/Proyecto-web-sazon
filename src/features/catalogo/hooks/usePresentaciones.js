import { useEffect, useState } from 'react'
import { productoServicio } from '../services/productoServicio'

export function usePresentaciones() {
  const [presentaciones, setPresentaciones] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    const cargarPresentaciones = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const data = await productoServicio.listarPresentaciones()
        if (isMounted) {
          setPresentaciones(Array.isArray(data) ? data : [])
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err?.message ||
              'No fue posible cargar las presentaciones comerciales.'
          )
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    cargarPresentaciones()

    return () => {
      isMounted = false
    }
  }, [])

  return {
    presentaciones,
    isLoading,
    error,
    isEmpty: !isLoading && !error && presentaciones.length === 0,
  }
}