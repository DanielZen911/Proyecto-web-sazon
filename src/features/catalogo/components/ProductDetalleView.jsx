import { Link } from 'react-router-dom'
import styles from './ProductDetalleView.module.css'

/**
 * Vista presentacional pura para la ficha detallada de un producto Nutresa
 * y sus recetas relacionadas.
 * @param {{
 *   producto: {
 *     id: number|string,
 *     nombre: string,
 *     marca: string,
 *     categoria: string,
 *     descripcion: string,
 *     imagen: string,
 *     disponible?: boolean
 *   },
 *   recetas: Array<{
 *     id: number|string,
 *     titulo: string,
 *     tiempoPreparacion?: string,
 *     dificultad?: string
 *   }>
 * }} props
 */
function ProductDetalleView({ producto, recetas = [] }) {
  const {
    nombre = '',
    marca = '',
    categoria = '',
    descripcion = '',
    imagen = '',
    disponible = true,
  } = producto

  const altText = `Fotografía oficial de ${nombre}, marca ${marca}`

  return (
    <div className={styles.detailWrapper}>
      <Link to="/catalogo" className={styles.backLink}>
        ← Volver al catálogo
      </Link>

      <article className={`${styles.productCard} catalogo-producto-detalle`}>
        <figure className={styles.mediaBox}>
          <img src={imagen} alt={altText} className={styles.productImage} />
        </figure>

        <div className={styles.infoBox}>
          <div className={styles.metaRow}>
            <span className={styles.brandBadge}>{marca}</span>
            <span className={styles.categoryTag}>{categoria}</span>
          </div>

          <h1 className={styles.title}>{nombre}</h1>
          <p className={styles.description}>{descripcion}</p>

          <p className={styles.statusRow}>
            {disponible ? '● Disponible en portafolio Nutresa' : '○ No disponible temporalmente'}
          </p>
        </div>
      </article>

      <section className={styles.recipesSection} aria-labelledby="recetas-relacionadas-titulo">
        <h2 id="recetas-relacionadas-titulo" className={styles.recipesHeading}>
          Recetas donde aparece este producto ({recetas.length})
        </h2>

        {recetas.length === 0 ? (
          <p className={styles.emptyRecipes}>
            Aún no hay recetas asociadas a este producto en el recetario.
          </p>
        ) : (
          <div className={styles.recipesGrid}>
            {recetas.map((receta) => (
              <article key={receta.id} className={styles.recipeItem}>
                <h3 className={styles.recipeTitle}>{receta.titulo}</h3>
                <div className={styles.recipeMeta}>
                  {receta.tiempoPreparacion ? <span>⏱ {receta.tiempoPreparacion}</span> : null}
                  {receta.dificultad ? <span>★ Dificultad: {receta.dificultad}</span> : null}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default ProductDetalleView