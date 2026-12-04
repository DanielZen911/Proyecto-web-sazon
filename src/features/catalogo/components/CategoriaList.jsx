import styles from './CategoriaList.module.css'

/**
 * Listado semántico de categorías de productos del catálogo Nutresa.
 *
 * @param {{
 *   categorias: Array<{
 *     idCategoria: number,
 *     nombreCategoria: string,
 *     descripcion?: string,
 *     activa?: boolean
 *   }>,
 *   isLoading?: boolean,
 *   error?: string | null,
 *   isEmpty?: boolean
 * }} props
 */
function CategoriaList({
  categorias = [],
  isLoading = false,
  error = null,
  isEmpty = false,
}) {
  return (
    <section
      className={styles.section}
      aria-labelledby="catalogo-categorias-titulo"
    >
      <header className={styles.header}>
        <h2 id="catalogo-categorias-titulo" className={styles.title}>
          Categorías de Productos
        </h2>
        <p className={styles.subtitle}>
          Explora las líneas del portafolio corporativo de Grupo Nutresa.
        </p>
      </header>

      {isLoading ? (
        <article className={styles.statusCard} role="status">
          Cargando categorías del catálogo...
        </article>
      ) : null}

      {error ? (
        <article
          className={`${styles.statusCard} ${styles.statusError}`}
          role="alert"
        >
          {error}
        </article>
      ) : null}

      {isEmpty ? (
        <article className={styles.statusCard}>
          No hay categorías registradas en este momento.
        </article>
      ) : null}

      {!isLoading && !error && !isEmpty ? (
        <ul className={styles.grid}>
          {categorias.map((categoria) => {
            const estaActiva = categoria.activa !== false

            return (
              <li key={categoria.idCategoria} className={styles.item}>
                <article
                  className={`${styles.card} catalogo-categoria-card`}
                  aria-label={`Categoría ${categoria.nombreCategoria}`}
                >
                  <div className={styles.cardTop}>
                    <span className={styles.badgeCodigo}>
                      #{String(categoria.idCategoria).padStart(2, '0')}
                    </span>
                    <span
                      className={`${styles.badgeEstado} ${
                        !estaActiva ? styles.badgeInactiva : ''
                      }`}
                    >
                      {estaActiva ? 'Activa' : 'Inactiva'}
                    </span>
                  </div>

                  <h3 className={styles.cardTitle}>
                    {categoria.nombreCategoria}
                  </h3>

                  {categoria.descripcion ? (
                    <p className={styles.cardDescription}>
                      {categoria.descripcion}
                    </p>
                  ) : null}
                </article>
              </li>
            )
          })}
        </ul>
      ) : null}
    </section>
  )
}

export default CategoriaList