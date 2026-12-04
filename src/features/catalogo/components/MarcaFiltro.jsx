import styles from './MarcaFiltro.module.css'

export default function MarcaFiltro({
  marcas = [],
  marcaSeleccionada = null,
  onSeleccionarMarca,
  cargando = false,
  error = null,
}) {
  return (
    <section className={styles.seccionMarcas} aria-labelledby="titulo-marcas-nutresa">
      <div className={styles.encabezado}>
        <h2 id="titulo-marcas-nutresa" className={styles.titulo}>
          Marcas Grupo Nutresa
        </h2>
        {marcaSeleccionada !== null && (
          <button
            type="button"
            className={`catalogo-marca-btn ${styles.btnLimpiar}`}
            onClick={() => onSeleccionarMarca(null)}
          >
            Mostrar todas
          </button>
        )}
      </div>

      {cargando && <p role="status">Cargando marcas corporativas...</p>}

      {error && (
        <p className={styles.alertaError} role="alert">
          {error}
        </p>
      )}

      {!cargando && !error && (
        <ul className={styles.listaMarcas}>
          {marcas.map((marca) => {
            const activa = Number(marcaSeleccionada) === Number(marca.idMarca)
            return (
              <li key={marca.idMarca}>
                <button
                  type="button"
                  aria-pressed={activa}
                  className={`catalogo-marca-btn ${styles.btnMarca} ${
                    activa ? styles.btnMarcaActiva : ''
                  }`}
                  onClick={() => onSeleccionarMarca(marca.idMarca)}
                >
                  {marca.nombreMarca}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}