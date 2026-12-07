import { Link, useParams } from 'react-router-dom'
import ProductDetalleView from '@/features/catalogo/components/ProductDetalleView'
import { useProductoDetalle } from '@/features/catalogo/hooks/useProductoDetalle'
import styles from './ProductoDetallePage.module.css'

function ProductoDetallePage() {
  const { id } = useParams()
  const { producto, recetas, isLoading, error } = useProductoDetalle(id)

  return (
    <section className={styles.pageContainer} aria-label="Ficha detallada del producto">
      {isLoading ? (
        <article className={styles.statusCard} role="status">
          Cargando ficha detallada del producto...
        </article>
      ) : null}

      {error ? (
        <article className={`${styles.statusCard} ${styles.statusError}`} role="alert">
          <p>{error}</p>
          <Link to="/catalogo" className={styles.retryLink}>
            Volver al catálogo
          </Link>
        </article>
      ) : null}

      {!isLoading && !error && producto ? (
        <ProductDetalleView producto={producto} recetas={recetas} />
      ) : null}
    </section>
  )
}

export default ProductoDetallePage