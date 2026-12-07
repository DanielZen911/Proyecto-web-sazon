import { useState } from 'react'
import CategoriaForm from './CategoriaForm'
import styles from './CategoriaList.module.css'

/**
 * Listado semántico de categorías de productos del catálogo Nutresa
 * con botón píldora integrado para desplegar el formulario de alta.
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
 *   isEmpty?: boolean,
 *   onCrearCategoria?: (nuevaCategoria: {
 *     idCategoria: number,
 *     nombreCategoria: string
 *   }) => Promise<object>,
 *   siguienteId?: number,
 *   isCreating?: boolean
 * }} props
 */
function CategoriaList({
  categorias = [],
  isLoading = false,
  error = null,
  isEmpty = false,
  onCrearCategoria,
  siguienteId = 7,
  isCreating = false,
}) {
  const [mostrarFormulario, setMostrarFormulario] = useState(false)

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

      {!isLoading && !error && (
        <ul className={styles.listaCategorias}>
          {!isEmpty &&
            categorias.map((categoria) => {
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

          {onCrearCategoria ? (
            <li>
              <button
                type="button"
                aria-expanded={mostrarFormulario}
                className={`${styles.btnAgregarPill} ${
                  mostrarFormulario ? styles.btnAgregarPillActivo : ''
                }`}
                onClick={() => setMostrarFormulario((prev) => !prev)}
              >
                {mostrarFormulario ? '× Cancelar' : '+ Agregar'}
              </button>
            </li>
          ) : null}
        </ul>
      )}

      {mostrarFormulario && onCrearCategoria ? (
        <CategoriaForm
          onCrearCategoria={onCrearCategoria}
          siguienteId={siguienteId}
          isCreating={isCreating}
          onCancelar={() => setMostrarFormulario(false)}
        />
      ) : null}
    </section>
  )
}

export default CategoriaList