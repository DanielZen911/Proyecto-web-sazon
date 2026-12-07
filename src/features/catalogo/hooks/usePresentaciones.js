import { useCallback, useEffect, useState } from 'react'
import { productoServicio } from '../services/productoServicio'

export function usePresentaciones() {
  const [presentaciones, setPresentaciones] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const cargarPresentaciones = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      const data = await productoServicio.listarPresentaciones()
      setPresentaciones(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(
        err?.message ||
          'No fue posible cargar las presentaciones comerciales.'
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    cargarPresentaciones()
  }, [cargarPresentaciones])

  const registrarPresentacion = useCallback(async (datosPresentacion) => {
    try {
      const creada = await productoServicio.crearPresentacion(datosPresentacion)
      setPresentaciones((prev) => [creada, ...prev])
      return creada
    } catch (err) {
      throw err
    }
  }, [])

  return {
    presentaciones,
    isLoading,
    error,
    isEmpty: !isLoading && !error && presentaciones.length === 0,
    registrarPresentacion,
    recargarPresentaciones: cargarPresentaciones,
  }
}