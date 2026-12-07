import { Link } from 'react-router-dom'
import styles from './ProductCard.module.css'

/**
 * Tarjeta semántica de producto para la vitrina del catálogo Nutresa.
 * @param {{
 *   id: number|string,
 *   nombre: string,
 *   marca: string,
 *   categoria: string,
 *   imagen: string
 * }} props
 */
function ProductCard({
  id,
  nombre = '',
  marca = '',
  categoria = '',
  imagen = '',
}) {
  const altText = `${nombre} de la marca ${marca}, categoría ${categoria}`

  return (
    <article className={`${styles.catalogoProductoTarjeta} catalogo-producto-tarjeta`}>
      <Link to={`/catalogo/${id}`} className={styles.cardLink} aria-label={`Ver detalle de ${nombre}`}>
        <figure className={styles.mediaWrapper}>
          <img
            src={imagen}
            alt={altText}
            className={styles.productImage}
            loading="lazy"
          />
          <span className={styles.categoryBadge}>{categoria}</span>
        </figure>

        <div className={styles.cardBody}>
          <span className={styles.brandLabel}>{marca}</span>
          <h2 className={styles.productTitle}>{nombre}</h2>
          <span className={styles.detailHint}>Ver ficha detallada →</span>
        </div>
      </Link>
    </article>
  )
}

export default ProductCard