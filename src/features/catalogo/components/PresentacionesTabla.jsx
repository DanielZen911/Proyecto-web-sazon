import { usePresentaciones } from '../hooks/usePresentaciones'
import styles from './PresentacionesTabla.module.css'

function PresentacionesTabla({
  presentaciones: presentacionesProp,
  isLoading: isLoadingProp,
  error: errorProp,
  isEmpty: isEmptyProp,
  // ===== G1-PRE · Presentaciones · edición (HU 4.3) · inicio =====
  onEditarPresentacion,
  presentacionEditandoId = null,
  // ===== G1-PRE · Presentaciones · edición (HU 4.3) · fin =====
}) {
  const hookData = usePresentaciones()

  const presentaciones = presentacionesProp ?? hookData.presentaciones
  const isLoading = isLoadingProp ?? hookData.isLoading
  const error = errorProp ?? hookData.error
  const isEmpty = isEmptyProp ?? hookData.isEmpty
  const mostrarAcciones = typeof onEditarPresentacion === 'function'

  return (
    <section
      className={styles.wrapper}
      aria-labelledby="presentaciones-comerciales-titulo"
    >
      <header className={styles.header}>
        <h2 id="presentaciones-comerciales-titulo" className={styles.title}>
          Presentaciones Comerciales
        </h2>
        <p className={styles.subtitle}>
          Formatos de empaque y unidades de medida oficiales del portafolio.
        </p>
      </header>

      {isLoading ? (
        <article className={styles.statusCard} role="status">
          Cargando presentaciones comerciales...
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
          No hay presentaciones comerciales registradas en este momento.
        </article>
      ) : null}

      {!isLoading && !error && !isEmpty ? (
        <div className={styles.tableResponsive}>
          <table
            className={`${styles.table} catalogo-presentacion-tabla`}
          >
            <caption className={styles.caption}>
              Listado de presentaciones, empaques y unidades de medida comerciales
            </caption>
            <thead>
              <tr>
                <th scope="col" className={styles.th}>
                  Producto
                </th>
                <th scope="col" className={styles.th}>
                  Marca
                </th>
                <th scope="col" className={styles.th}>
                  Presentación / Empaque
                </th>
                <th scope="col" className={styles.th}>
                  Cantidad
                </th>
                <th scope="col" className={styles.th}>
                  Unidad de Medida
                </th>
                <th scope="col" className={styles.th}>
                  Disponibilidad
                </th>
                {/* ===== G1-PRE · Presentaciones · edición (HU 4.3) · inicio ===== */}
                {mostrarAcciones ? (
                  <th scope="col" className={styles.th}>
                    Acciones
                  </th>
                ) : null}
                {/* ===== G1-PRE · Presentaciones · edición (HU 4.3) · fin ===== */}
              </tr>
            </thead>
            <tbody>
              {presentaciones.map((item) => {
                const estadoTexto = item.disponible ? 'Disponible' : 'Agotado'
                const badgeClass = item.disponible
                  ? styles.badgeAvailable
                  : styles.badgeUnavailable
                const estaEditando =
                  presentacionEditandoId !== null &&
                  String(presentacionEditandoId) === String(item.id)

                return (
                  <tr
                    key={item.id}
                    className={`${styles.row} ${estaEditando ? styles.rowEditing : ''}`}
                  >
                    <td className={`${styles.td} ${styles.productCell}`}>
                      {item.producto}
                    </td>
                    <td className={styles.td}>
                      <span className={styles.brandCell}>
                        {item.logoMarca ? (
                          <img
                            src={item.logoMarca}
                            alt={`Logo de ${item.marca}`}
                            className={styles.brandLogo}
                            loading="lazy"
                          />
                        ) : null}
                        <span>{item.marca}</span>
                      </span>
                    </td>
                    <td className={styles.td}>{item.presentacion}</td>
                    <td className={`${styles.td} ${styles.monoValue}`}>
                      {item.cantidad}
                    </td>
                    <td className={styles.td}>
                      {item.unidadMedida}
                    </td>
                    <td className={styles.td}>
                      <span className={`${styles.statusBadge} ${badgeClass}`}>
                        {estadoTexto}
                      </span>
                    </td>
                    {/* ===== G1-PRE · Presentaciones · edición (HU 4.3) · inicio ===== */}
                    {mostrarAcciones ? (
                      <td className={styles.td}>
                        <button
                          type="button"
                          onClick={() => onEditarPresentacion(item)}
                          className={styles.editButton}
                        >
                          {estaEditando ? 'Editando' : 'Editar'}
                        </button>
                      </td>
                    ) : null}
                    {/* ===== G1-PRE · Presentaciones · edición (HU 4.3) · fin ===== */}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  )
}

export default PresentacionesTabla