import { useEffect, useState } from 'react'
import styles from './PresentacionEditarForm.module.css'

const FORMULARIO_VACIO = {
  id: '',
  producto: '',
  marca: '',
  presentacion: '',
  cantidad: '',
  unidadMedida: 'gramos',
  disponible: 'true',
}

function PresentacionEditarForm({
  presentacionSeleccionada,
  onCargarPresentacion,
  onGuardarPresentacion,
  onCancelar,
}) {
  const [formData, setFormData] = useState(FORMULARIO_VACIO)
  const [registroBase, setRegistroBase] = useState(null)
  const [isLoadingData, setIsLoadingData] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  useEffect(() => {
    let activo = true

    async function cargarDatos() {
      if (!presentacionSeleccionada?.id) {
        setFormData(FORMULARIO_VACIO)
        setRegistroBase(null)
        setErrorMsg('')
        return
      }

      setErrorMsg('')
      setSuccessMsg('')
      setIsLoadingData(true)

      try {
        const consultada =
          typeof onCargarPresentacion === 'function'
            ? await onCargarPresentacion(presentacionSeleccionada.id)
            : presentacionSeleccionada

        const fuente = consultada ?? presentacionSeleccionada

        if (!activo) return

        setRegistroBase(fuente)
        setFormData({
          id: fuente.id ?? presentacionSeleccionada.id ?? '',
          producto: fuente.producto ?? presentacionSeleccionada.producto ?? '',
          marca: fuente.marca ?? presentacionSeleccionada.marca ?? '',
          presentacion:
            fuente.presentacion ??
            fuente.nombrePresentacion ??
            presentacionSeleccionada.presentacion ??
            '',
          cantidad: String(
            fuente.cantidad ??
              fuente.pesoNeto ??
              presentacionSeleccionada.cantidad ??
              ''
          ),
          unidadMedida:
            fuente.unidadMedida ??
            presentacionSeleccionada.unidadMedida ??
            'gramos',
          disponible:
            (typeof fuente.disponible === 'boolean'
              ? fuente.disponible
              : Boolean(presentacionSeleccionada.disponible))
              ? 'true'
              : 'false',
        })
      } catch (err) {
        if (!activo) return
        setErrorMsg(
          err?.message ||
            'No fue posible cargar los datos actuales de la presentación.'
        )
      } finally {
        if (activo) setIsLoadingData(false)
      }
    }

    cargarDatos()

    return () => {
      activo = false
    }
  }, [presentacionSeleccionada, onCargarPresentacion])

  if (!presentacionSeleccionada && !successMsg) {
    return null
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errorMsg) setErrorMsg('')
    if (successMsg) setSuccessMsg('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    const presentacionTrim = formData.presentacion.trim()
    const productoTrim = formData.producto.trim()
    const marcaTrim = formData.marca.trim()
    const cantidadNumero = Number(formData.cantidad)

    if (
      !productoTrim ||
      !marcaTrim ||
      !presentacionTrim ||
      Number.isNaN(cantidadNumero) ||
      cantidadNumero <= 0
    ) {
      setErrorMsg(
        'Completa producto, marca, presentación/empaque y una cantidad mayor a 0.'
      )
      return
    }

    setIsSubmitting(true)
    try {
      const idObjetivo = formData.id || presentacionSeleccionada?.id
      await onGuardarPresentacion(
        idObjetivo,
        {
          idPresentacion: registroBase?.idPresentacion ?? idObjetivo,
          producto: productoTrim,
          marca: marcaTrim,
          presentacion: presentacionTrim,
          nombrePresentacion: presentacionTrim,
          cantidad: cantidadNumero,
          pesoNeto: cantidadNumero,
          unidadMedida: formData.unidadMedida,
          disponible: formData.disponible === 'true',
        },
        registroBase ?? presentacionSeleccionada ?? {}
      )

      setSuccessMsg(
        `La presentación "${presentacionTrim}" se actualizó correctamente.`
      )
      if (typeof onCancelar === 'function') {
        onCancelar()
      }
    } catch (err) {
      setErrorMsg(
        err?.message || 'Ocurrió un error al actualizar la presentación.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      className={styles.card}
      aria-labelledby="editar-presentacion-titulo"
    >
      {presentacionSeleccionada ? (
        <form onSubmit={handleSubmit}>
          <fieldset className={styles.fieldset} disabled={isLoadingData || isSubmitting}>
            <legend id="editar-presentacion-titulo" className={styles.legend}>
              Editar Presentación Comercial
            </legend>

            <p className={styles.metaText}>
              ID de registro: <span className={styles.monoInline}>{formData.id}</span>
              {isLoadingData ? ' · Cargando datos actuales...' : ''}
            </p>

            <div className={styles.rowTwoCols}>
              <div className={styles.fieldGroup}>
                <label htmlFor="editProducto" className={styles.label}>
                  Producto
                </label>
                <input
                  id="editProducto"
                  name="producto"
                  type="text"
                  required
                  value={formData.producto}
                  onChange={handleChange}
                  className={styles.input}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="editMarca" className={styles.label}>
                  Marca
                </label>
                <input
                  id="editMarca"
                  name="marca"
                  type="text"
                  required
                  value={formData.marca}
                  onChange={handleChange}
                  className={styles.input}
                />
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="editPresentacion" className={styles.label}>
                Presentación / Empaque
              </label>
              <input
                id="editPresentacion"
                name="presentacion"
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={formData.presentacion}
                onChange={handleChange}
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="editCantidad" className={styles.label}>
                Cantidad / Peso Neto
              </label>
              <input
                id="editCantidad"
                name="cantidad"
                type="number"
                required
                min="0.01"
                step="0.01"
                value={formData.cantidad}
                onChange={handleChange}
                className={styles.input}
              />
            </div>

            <div className={styles.rowTwoCols}>
              <div className={styles.fieldGroup}>
                <label htmlFor="editUnidadMedida" className={styles.label}>
                  Unidad de Medida
                </label>
                <select
                  id="editUnidadMedida"
                  name="unidadMedida"
                  value={formData.unidadMedida}
                  onChange={handleChange}
                  className={styles.select}
                >
                  <option value="gramos">gramos</option>
                  <option value="unidades">unidades</option>
                  <option value="cajas">cajas</option>
                  <option value="mililitros">mililitros</option>
                </select>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="editDisponible" className={styles.label}>
                  Disponibilidad
                </label>
                <select
                  id="editDisponible"
                  name="disponible"
                  value={formData.disponible}
                  onChange={handleChange}
                  className={styles.select}
                >
                  <option value="true">Disponible</option>
                  <option value="false">Agotado</option>
                </select>
              </div>
            </div>

            <div className={styles.actions}>
              <button
                type="button"
                onClick={onCancelar}
                disabled={isSubmitting}
                className={styles.btnSecondary}
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSubmitting || isLoadingData}
                className={styles.btnPrimary}
              >
                {isSubmitting ? 'Guardando...' : 'Guardar cambios'}
              </button>
            </div>
          </fieldset>
        </form>
      ) : null}

      {errorMsg ? (
        <div
          className={styles.alertError}
          role="alert"
          aria-live="assertive"
        >
          {errorMsg}
        </div>
      ) : null}

      {successMsg ? (
        <div
          className={styles.alertSuccess}
          role="status"
          aria-live="polite"
        >
          {successMsg}
        </div>
      ) : null}
    </section>
  )
}

export default PresentacionEditarForm