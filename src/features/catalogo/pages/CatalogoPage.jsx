import ProductCard from '@/features/catalogo/components/ProductCard'
import { useCatalogo } from '@/features/catalogo/hooks/useCatalogo'
import styles from './CatalogoPage.module.css'
import { useSearch } from '@/core/context/useSearch'

function CatalogoPage() {
  const { productos=[], isLoading, error } = useCatalogo()
  const { terminoBusqueda='' } = useSearch()
  const termino = (terminoBusqueda || '').toLowerCase().trim()


  const productosFiltrados = (productos || []).filter((producto) => {
     if (!termino) return true

  const coincideNombre = producto.nombre?.toLowerCase().includes(termino) 
  const coincideMarca = producto.marca?.toLowerCase().includes(termino) 
  const coincideCategoria = producto.categoria?.toLowerCase().includes(termino) 
  const coincideDescripcion = producto.descripcion?.toLowerCase().includes(termino)

  const estadoTexto = producto.disponible ? 'disponible disponibles' : 'no disponible agotado agotados' 
  const coincideDisponibilidad = 
  producto.disponibilidad?.toLowerCase().includes(termino) ||
  estadoTexto.includes(termino)

  return(
    coincideNombre || 
    coincideMarca || 
    coincideCategoria || 
    coincideDescripcion || 
    coincideDisponibilidad 
  )
})
const sinResultadosDeBusqueda = Boolean(termino) && productosFiltrados.length === 0
const catalogoVacio=!termino && (!productos || productos.length === 0)
  return (
    <section className={styles.module} aria-labelledby="catalogo-titulo">
      <header className={styles.header}>
        <h1 id="catalogo-titulo">Catálogo Nutresa</h1>
        <p className={styles.subtitle}>
          Explora el portafolio oficial por marca, categoría y disponibilidad.
        </p>
      </header>

      {isLoading ? (
        <article className={styles.statusCard} role="status">
          Cargando productos del catálogo...
        </article>
      ) : null}
      

      {error ? (
        <article className={`${styles.statusCard} ${styles.statusError}`} role="alert">
          {error}
        </article>
      ) : null}
      {!isLoading && !error && catalogoVacio ?(
        <article className={styles.statusCard}>
          No hay productos disponibles en este momento
        </article>
      ): null}
      

      {!isLoading && !error && sinResultadosDeBusqueda ? (
        <article className={styles.statusCard}role="status">
           No se encontraron productos disponibles para "{terminoBusqueda}".
        </article>
        ) : null}
        
      {!isLoading && !error && productosFiltrados.length > 0 ? (
        <div className={styles.vitrinaGrid}>
          {productosFiltrados.map((producto) => (
            <ProductCard
              key={producto.id}
              nombre={producto.nombre}
              marca={producto.marca}
              categoria={producto.categoria}
              imagen={producto.imagen}
            />
          ))}
        </div>
      ) : null}
    </section>
  )
}

export default CatalogoPage