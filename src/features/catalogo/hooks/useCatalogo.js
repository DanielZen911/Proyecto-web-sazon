import { useEffect, useState } from 'react'
import { catalogoService } from '../services/catalogoService'

export function useCatalogo() {
  const [productos, setProductos] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    const cargarProductos = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const data = await catalogoService.listarTodos()
        if (isMounted) {
          setProductos(Array.isArray(data) ? data : [])
        }
      } catch (err) {
        if (isMounted) {
          setError(err?.message || 'No fue posible cargar los productos del catálogo.')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    cargarProductos()

    return () => {
      isMounted = false
    }
  }, [])

  const agregarProducto = async (datosProducto) => {
    const productoCreado = await catalogoService.crearProducto(datosProducto)
    setProductos((prevProductos) => [productoCreado, ...prevProductos])
    return productoCreado
  }

  return {
    productos,
    isLoading,
    error,
    isEmpty: !isLoading && !error && productos.length === 0,
    agregarProducto,
  }
}