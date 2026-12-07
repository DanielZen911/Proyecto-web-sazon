import styles from './CategoriaList.module.css'

/**
 * Listado semántico de categorías de productos del catálogo Nutresa
 * con estética unificada junto al bloque de marcas corporativas.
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
      className={styles.seccionCategorias}
      aria-labelledby="catalogo-categorias-titulo"
    >
      <div className={styles.encabezado}>
        <h2 id="catalogo-categorias-titulo" className={styles.titulo}>
          Categorías de Productos
        </h2>
      </div>

      {isLoading && <p role="status">Cargando categorías corporativas...</p>}

      {error && (
        <p className={styles.alertaError} role="alert">
          {error}
        </p>
      )}

      {isEmpty && (
        <p role="status">No hay categorías disponibles en este momento.</p>
      )}

      {!isLoading && !error && !isEmpty && (
        <ul className={styles.listaCategorias}>
          {categorias.map((categoria) => {
            const activa = categoria.activa !== false
            return (
              <li key={categoria.idCategoria}>
                <article
                  className={`catalogo-categoria-card ${styles.cardCategoria} ${
                    !activa ? styles.cardCategoriaInactiva : ''
                  }`}
                  title={categoria.descripcion || categoria.nombreCategoria}
                  aria-label={`Categoría ${categoria.nombreCategoria}`}
                >
                  {categoria.nombreCategoria}
                </article>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default CategoriaList