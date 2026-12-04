import PresentacionesTabla from '@/features/catalogo/components/PresentacionesTabla'
import ProductCard from '@/features/catalogo/components/ProductCard'
import { useCatalogo } from '@/features/catalogo/hooks/useCatalogo'
// ===== G1-CAT · Categorías · inicio (imports) =====
import CategoriaList from '@/features/catalogo/components/CategoriaList'
import { useCategorias } from '@/features/catalogo/hooks/useCategorias'
// ===== G1-CAT · Categorías · fin (imports) =====
import styles from './CatalogoPage.module.css'

function CatalogoPage() {
  const { productos, isLoading, error, isEmpty } = useCatalogo()

  // ===== G1-CAT · Categorías · inicio (estado) =====
  const {
    categorias,
    isLoading: isLoadingCategorias,
    error: errorCategorias,
    isEmpty: isEmptyCategorias,
  } = useCategorias()
  // ===== G1-CAT · Categorías · fin (estado) =====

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

      {isEmpty ? (
        <article className={styles.statusCard}>
          No hay productos disponibles en este momento.
        </article>
      ) : null}

      {!isLoading && !error && !isEmpty ? (
        <div className={styles.vitrinaGrid}>
          {productos.map((producto) => (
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