import { useState } from 'react'
import CategoriaDetalle from './CategoriaDetalle'
import CategoriaForm from './CategoriaForm'
import styles from './CategoriaList.module.css'

/**
 * Listado semántico e interactivo de categorías de productos del catálogo Nutresa.
 * Permite consultar el detalle técnico por ID y desplegar el formulario de creación.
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
 *   isCreating?: boolean,
 *   categoriaSeleccionadaId?: number | null,
 *   categoriaDetalle?: object | null,
 *   isLoadingDetalle?: boolean,
 *   errorDetalle?: string | null,
 *   onSeleccionarCategoria?: (id: number) => Promise<object | null>,
 *   onCerrarDetalle?: () => void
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
  categoriaSeleccionadaId = null,
  categoriaDetalle = null,
  isLoadingDetalle = false,
  errorDetalle = null,
  onSeleccionarCategoria,
  onCerrarDetalle,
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
              const seleccionada =
                categoriaSeleccionadaId !== null &&
                Number(categoriaSeleccionadaId) === Number(categoria.idCategoria)

              return (
                <li key={categoria.idCategoria}>
                  <button
                    type="button"
                    aria-pressed={seleccionada}
                    className={`catalogo-categoria-card ${styles.cardCategoria} ${
                      seleccionada ? styles.cardCategoriaActiva : ''
                    } ${!activa ? styles.cardCategoriaInactiva : ''}`}
                    title={`Consultar detalle de ${categoria.nombreCategoria}`}
                    onClick={() =>
                      onSeleccionarCategoria?.(categoria.idCategoria)
                    }
                  >
                    {categoria.nombreCategoria}
                  </button>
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

      <CategoriaDetalle
        categoria={categoriaDetalle}
        isLoading={isLoadingDetalle}
        error={errorDetalle}
        onCerrar={onCerrarDetalle}
      />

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