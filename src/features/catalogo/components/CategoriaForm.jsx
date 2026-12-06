import { useEffect, useState } from 'react'
import { normalizarTextoUTF8 } from '@/features/catalogo/utils/stringNormalizer'
import styles from './CategoriaForm.module.css'

/**
 * Formulario semántico para el registro de una nueva categoría de productos.
 *
 * @param {{
 *   onCrearCategoria: (nuevaCategoria: {
 *     idCategoria: number,
 *     nombreCategoria: string,
 *     descripcion?: string
 *   }) => Promise<object>,
 *   siguienteId?: number,
 *   isCreating?: boolean
 * }} props
 */
function CategoriaForm({
  onCrearCategoria,
  siguienteId = 7,
  isCreating = false,
}) {
  const [idCategoria, setIdCategoria] = useState(String(siguienteId))
  const [nombreCategoria, setNombreCategoria] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [mensajeError, setMensajeError] = useState('')
  const [mensajeExito, setMensajeExito] = useState('')

  useEffect(() => {
    setIdCategoria(String(siguienteId))
  }, [siguienteId])

  const handleSubmit = async (evento) => {
    evento.preventDefault()
    setMensajeError('')
    setMensajeExito('')

    const idNumerico = Number(idCategoria)
    const nombreNormalizado = normalizarTextoUTF8(nombreCategoria)
    const descripcionNormalizada = normalizarTextoUTF8(descripcion)

    if (!Number.isInteger(idNumerico) || idNumerico <= 0) {
      setMensajeError('Ingresa un ID numérico entero mayor a 0.')
      return
    }

    if (!nombreNormalizado) {
      setMensajeError('El nombre de la categoría es obligatorio.')
      return
    }

    try {
      const creada = await onCrearCategoria({
        idCategoria: idNumerico,
        nombreCategoria: nombreNormalizado,
        descripcion: descripcionNormalizada,
      })

      setNombreCategoria('')
      setDescripcion('')
      setMensajeExito(
        `Categoría "${creada.nombreCategoria}" registrada correctamente.`
      )
    } catch (error) {
      setMensajeError(
        error?.message || 'Ocurrió un error al registrar la categoría.'
      )
    }
  }

  return (
    <form
      className={`catalogo-categoria-form ${styles.formCard}`}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="catalogo-categoria-form-titulo"
    >
      <fieldset className={styles.fieldset} disabled={isCreating}>
        <legend id="catalogo-categoria-form-titulo" className={styles.legend}>
          Registrar nueva categoría
        </legend>

        <div className={styles.fieldsGrid}>
          <div className={styles.fieldGroup}>
            <label htmlFor="categoria-id" className={styles.label}>
              ID Categoría <span className={styles.requiredMark}>*</span>
            </label>
            <input
              id="categoria-id"
              name="idCategoria"
              type="number"
              min="1"
              step="1"
              required
              className={styles.input}
              value={idCategoria}
              onChange={(e) => setIdCategoria(e.target.value)}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="categoria-nombre" className={styles.label}>
              Nombre <span className={styles.requiredMark}>*</span>
            </label>
            <input
              id="categoria-nombre"
              name="nombreCategoria"
              type="text"
              required
              placeholder="Ej. Colección de postres con piña"
              className={styles.input}
              value={nombreCategoria}
              onChange={(e) => setNombreCategoria(e.target.value)}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="categoria-descripcion" className={styles.label}>
              Descripción (opcional)
            </label>
            <input
              id="categoria-descripcion"
              name="descripcion"
              type="text"
              placeholder="Breve detalle de la línea de productos"
              className={styles.input}
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />
          </div>
        </div>

        {mensajeError ? (
          <p className={`${styles.alert} ${styles.alertError}`} role="alert">
            {mensajeError}
          </p>
        ) : null}

        {mensajeExito ? (
          <p className={`${styles.alert} ${styles.alertSuccess}`} role="alert">
            {mensajeExito}
          </p>
        ) : null}

        <div className={styles.actions}>
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={isCreating}
          >
            {isCreating ? 'Guardando...' : '+ Agregar categoría'}
          </button>
        </div>
      </fieldset>
    </form>
  )
}

export default CategoriaForm