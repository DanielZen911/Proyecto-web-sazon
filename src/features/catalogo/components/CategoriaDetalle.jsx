import styles from './CategoriaDetalle.module.css'

/**
 * Panel técnico accesible con el detalle de una categoría consultada por ID.
 * Maneja estados de carga, registro inexistente (null) y errores sin romper la vista.
 *
 * @param {{
 *   categoria?: {
 *     idCategoria: number,
 *     nombreCategoria: string,
 *     descripcion?: string,
 *     activa?: boolean
 *   } | null,
 *   isLoading?: boolean,
 *   error?: string | null,
 *   onCerrar?: () => void
 * }} props
 */
function CategoriaDetalle({
  categoria = null,
  isLoading = false,
  error = null,
  onCerrar,
}) {
  if (isLoading) {
    return (
      <article className={styles.detallePanel} role="status">
        <p className={styles.statusText}>
          Consultando ficha técnica de la categoría...
        </p>
      </article>
    )
  }

  if (error) {
    return (
      <article className={styles.alertError} role="alert">
        <span>{error}</span>
        {onCerrar ? (
          <button
            type="button"
            className={styles.btnCerrar}
            onClick={onCerrar}
          >
            Cerrar
          </button>
        ) : null}
      </article>
    )
  }

  if (!categoria) {
    return null
  }

  const estaActiva = categoria.activa !== false

  return (
    <article
      className={`catalogo-categoria-detalle ${styles.detallePanel}`}
      aria-labelledby="catalogo-categoria-detalle-titulo"
    >
      <header className={styles.detalleHeader}>
        <h3
          id="catalogo-categoria-detalle-titulo"
          className={styles.detalleTitulo}
        >
          Detalle de Categoría · {categoria.nombreCategoria}
        </h3>

        {onCerrar ? (
          <button
            type="button"
            className={styles.btnCerrar}
            onClick={onCerrar}
            aria-label="Cerrar detalle de categoría"
          >
            × Cerrar
          </button>
        ) : null}
      </header>

      <dl className={styles.metaLista}>
        <div className={styles.metaItem}>
          <dt className={styles.metaTermino}>ID Categoría</dt>
          <dd className={`${styles.metaValor} ${styles.metaValorCodigo}`}>
            #{String(categoria.idCategoria).padStart(2, '0')}
          </dd>
        </div>

        <div className={styles.metaItem}>
          <dt className={styles.metaTermino}>Nombre Oficial</dt>
          <dd className={styles.metaValor}>{categoria.nombreCategoria}</dd>
        </div>

        <div className={styles.metaItem}>
          <dt className={styles.metaTermino}>Estado</dt>
          <dd className={styles.metaValor}>
            <span
              className={`${styles.estadoBadge} ${
                !estaActiva ? styles.estadoBadgeInactiva : ''
              }`}
            >
              {estaActiva ? 'Activa' : 'Inactiva'}
            </span>
          </dd>
        </div>

        {categoria.descripcion ? (
          <div className={`${styles.metaItem} ${styles.metaItemFull}`}>
            <dt className={styles.metaTermino}>Descripción técnica</dt>
            <dd className={styles.metaValor}>{categoria.descripcion}</dd>
          </div>
        ) : null}
      </dl>
    </article>
  )
}

export default CategoriaDetalle