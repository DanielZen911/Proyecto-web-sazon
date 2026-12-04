import PresentacionesTabla from '@/features/catalogo/components/PresentacionesTabla'
import ProductCard from '@/features/catalogo/components/ProductCard'
import { useCatalogo } from '@/features/catalogo/hooks/useCatalogo'
// ===== G1-CAT · Categorías · inicio (imports) =====
import CategoriaList from '@/features/catalogo/components/CategoriaList'
import { useCategorias } from '@/features/catalogo/hooks/useCategorias'
// ===== G1-CAT · Categorías · fin (imports) =====
import styles from './CatalogoPage.module.css'
import { useSearch } from '@/core/context/useSearch'

const normalizarTexto = (texto= '') =>
String (texto || '')
.normalize('NFD')
.replace(/[\u0300-\u036f]/g, '')
.toLowerCase()
.trim()

function CatalogoPage() {
  const { productos=[], isLoading, error } = useCatalogo()
  const { terminoBusqueda='' } = useSearch()
  const termino=normalizarTexto(terminoBusqueda)
  
  // ===== G1-CAT · Categorías · inicio (estado) =====
  const {
    categorias,
    isLoading: isLoadingCategorias,
    error: errorCategorias,
    isEmpty: isEmptyCategorias,
  } = useCategorias()
  // ===== G1-CAT · Categorías · fin (estado) =====

const productosFiltrados = (productos || []).filter((producto) => {
     if (!termino) return true

  const coincideNombre = normalizarTexto(producto.nombre).includes(termino) 
  const coincideMarca = normalizarTexto(producto.marca).includes(termino) 
  const coincideCategoria = normalizarTexto(producto.categoria).includes(termino) 
  const coincideDescripcion = normalizarTexto(producto.descripcion).includes(termino)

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

      {/* ===== G1-CAT · Categorías · inicio (vista) ===== */}
      <CategoriaList
        categorias={categorias}
        isLoading={isLoadingCategorias}
        error={errorCategorias}
        isEmpty={isEmptyCategorias}
      />
      {/* ===== G1-CAT · Categorías · fin (vista) ===== */}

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

      <PresentacionesTabla />
    </section>
  )
}

export default CatalogoPage