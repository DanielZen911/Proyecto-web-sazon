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

  // ===== G1-PRE · Presentaciones · edición (HU 4.3) · inicio =====
  const cargarPresentacionParaEdicion = useCallback(
    async (idPresentacion) => {
      return productoServicio.buscarPresentacionPorId(idPresentacion, presentaciones)
    },
    [presentaciones]
  )

  const editarPresentacion = useCallback(
    async (idPresentacion, datosActualizados, registroPrevio = {}) => {
      const actualizada = await productoServicio.actualizarPresentacion(
        idPresentacion,
        datosActualizados,
        registroPrevio
      )

      const idObjetivo = String(
        actualizada?.id ?? idPresentacion ?? ''
      ).trim()

      setPresentaciones((prev) =>
        prev.map((item) => {
          const coincideId = String(item.id ?? '').trim() === idObjetivo
          const coincideCodigo =
            registroPrevio?.idPresentacion &&
            String(item.idPresentacion ?? '').trim() ===
              String(registroPrevio.idPresentacion).trim()

          if (coincideId || coincideCodigo) {
            return {
              ...item,
              ...actualizada,
              id: item.id ?? actualizada.id,
            }
          }
          return item
        })
      )

      return actualizada
    },
    []
  )
  // ===== G1-PRE · Presentaciones · edición (HU 4.3) · fin =====

  return {
    presentaciones,
    isLoading,
    error,
    isEmpty: !isLoading && !error && presentaciones.length === 0,
    registrarPresentacion,
    cargarPresentacionParaEdicion,
    editarPresentacion,
    recargarPresentaciones: cargarPresentaciones,
  }
}