import styles from './ProductCard.module.css'

/**
 * Tarjeta semántica de producto para la vitrina del catálogo Nutresa.
 * @param {{
 *   nombre: string,
 *   marca: string,
 *   categoria: string,
 *   imagen: string
 * }} props
 */
function ProductCard({
  nombre = '',
  marca = '',
  categoria = '',
  imagen = '',
}) {
  const altText = `${nombre} de la marca ${marca}, categoría ${categoria}`

  return (
    <article className={`${styles.catalogoProductoTarjeta} catalogo-producto-tarjeta`}>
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
      </div>
    </article>
  )
}

export default ProductCard