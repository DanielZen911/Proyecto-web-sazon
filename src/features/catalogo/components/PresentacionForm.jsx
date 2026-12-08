import { useState } from 'react'
import styles from './PresentacionForm.module.css'

const ESTADO_INICIAL = {
  idPresentacion: '',
  nombrePresentacion: '',
  pesoNeto: '',
  unidadMedida: 'gramos',
  disponible: 'true',
}

function PresentacionForm({ onCrearPresentacion }) {
  const [formData, setFormData] = useState(ESTADO_INICIAL)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errorMsg) setErrorMsg('')
    if (successMsg) setSuccessMsg('')
  }

  const handleLimpiar = () => {
    setFormData(ESTADO_INICIAL)
    setErrorMsg('')
    setSuccessMsg('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    const idTrim = formData.idPresentacion.trim()
    const nombreTrim = formData.nombrePresentacion.trim()
    const pesoNumero = Number(formData.pesoNeto)

    if (!idTrim || !nombreTrim || Number.isNaN(pesoNumero) || pesoNumero <= 0) {
      setErrorMsg(
        'Verifica que ID Presentación, Nombre Presentación y Peso Neto (mayor a 0) sean válidos.'
      )
      return
    }

    setIsSubmitting(true)
    try {
      await onCrearPresentacion({
        idPresentacion: idTrim,
        nombrePresentacion: nombreTrim,
        pesoNeto: pesoNumero,
        unidadMedida: formData.unidadMedida,
        disponible: formData.disponible === 'true',
      })

      setSuccessMsg(`La presentación "${nombreTrim}" se registró correctamente.`)
      setFormData(ESTADO_INICIAL)
    } catch (error) {
      setErrorMsg(
        error?.message || 'Ocurrió un error al registrar la presentación.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      className={styles.card}
      aria-labelledby="registrar-presentacion-titulo"
    >
      <form onSubmit={handleSubmit}>
        <fieldset className={styles.fieldset}>
          <legend id="registrar-presentacion-titulo" className={styles.legend}>
            Registrar Nueva Presentación
          </legend>

          <div className={styles.fieldGroup}>
            <label htmlFor="idPresentacion" className={styles.label}>
              ID Presentación
            </label>
            <input
              id="idPresentacion"
              name="idPresentacion"
              type="text"
              required
              minLength={1}
              maxLength={40}
              placeholder="Ej. PRE-010"
              value={formData.idPresentacion}
              onChange={handleChange}
              className={styles.input}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="nombrePresentacion" className={styles.label}>
              Nombre Presentación
            </label>
            <input
              id="nombrePresentacion"
              name="nombrePresentacion"
              type="text"
              required
              minLength={2}
              maxLength={100}
              placeholder="Ej. Bolsa laminada 500g"
              value={formData.nombrePresentacion}
              onChange={handleChange}
              className={styles.input}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="pesoNeto" className={styles.label}>
              Peso Neto
            </label>
            <input
              id="pesoNeto"
              name="pesoNeto"
              type="number"
              required
              min="0.01"
              step="0.01"
              placeholder="Ej. 500"
              value={formData.pesoNeto}
              onChange={handleChange}
              className={styles.input}
            />
          </div>

          <div className={styles.rowTwoCols}>
            <div className={styles.fieldGroup}>
              <label htmlFor="unidadMedida" className={styles.label}>
                Unidad de Medida
              </label>
              <select
                id="unidadMedida"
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
              <label htmlFor="disponible" className={styles.label}>
                Disponibilidad
              </label>
              <select
                id="disponible"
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
              onClick={handleLimpiar}
              disabled={isSubmitting}
              className={styles.btnSecondary}
            >
              Limpiar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.btnPrimary}
            >
              {isSubmitting ? 'Registrando...' : 'Registrar presentación'}
            </button>
          </div>
        </fieldset>
      </form>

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

export default PresentacionForm