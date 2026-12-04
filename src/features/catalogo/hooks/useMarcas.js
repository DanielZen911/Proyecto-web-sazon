import { useState, useEffect } from 'react'
import { marcaService } from '../services/marcasService'

export function useMarcas() {
  const [marcas, setMarcas] = useState([])
  const [cargandoMarcas, setCargandoMarcas] = useState(true)
  const [errorMarcas, setErrorMarcas] = useState(null)

  useEffect(() => {
    let activo = true

    async function iniciarCarga() {
      try {
        setCargandoMarcas(true)
        setErrorMarcas(null)
        const data = await marcaService.listarMarcas()
        if (activo) {
          setMarcas(Array.isArray(data) ? data : [])
        }
      } catch (err) {
        if (activo) {
          setErrorMarcas(err?.message || 'No fue posible cargar las marcas corporativas.')
        }
      } finally {
        if (activo) {
          setCargandoMarcas(false)
        }
      }
    }

    iniciarCarga()

    return () => {
      activo = false
    }
  }, [])

  return {
    marcas,
    cargandoMarcas,
    errorMarcas,
  }
}