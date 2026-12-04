import { useState } from 'react'
import PresentacionesTabla from '@/features/catalogo/components/PresentacionesTabla'
import ProductCard from '@/features/catalogo/components/ProductCard'
import { useCatalogo } from '@/features/catalogo/hooks/useCatalogo'
import styles from './CatalogoPage.module.css'
// ===== G1-MAR · Marca · inicio =====
import MarcaFiltro from '@/features/catalogo/components/MarcaFiltro'
import { useMarcas } from '@/features/catalogo/hooks/useMarcas'
// ===== G1-MAR · Marca · fin =====

function CatalogoPage() {
  const { productos, isLoading, error, isEmpty } = useCatalogo()
  // ===== G1-MAR · Marca · inicio =====
  const { marcas, cargandoMarcas, errorMarcas } = useMarcas()
  const [marcaSeleccionada, setMarcaSeleccionada] = useState(null)

  const marcaActual = marcas.find(
    (m) => Number(m.idMarca) === Number(marcaSeleccionada)
  )

  const productosFiltrados =
    marcaSeleccionada === null
      ? productos
      : productos.filter((p) => {
          // Si el producto trae idMarca, se compara por id
          if (p.idMarca !== undefined && p.idMarca !== null) {
            return Number(p.idMarca) === Number(marcaSeleccionada)
          }
          // Si solo trae el nombre de la marca, se compara por nombre
          return (
            String(p.marca ?? '').toLowerCase() ===
            String(marcaActual?.nombreMarca ?? '').toLowerCase()
          )
        })
  // ===== G1-MAR · Marca · fin =====

  return (
    <section className={styles.module} aria-labelledby="catalogo-titulo">
      <header className={styles.header}>
        <h1 id="catalogo-titulo">Catálogo Nutresa</h1>
        <p className={styles.subtitle}>
          Explora el portafolio oficial por marca, categoría y disponibilidad.
        </p>
      </header>
      {/* ===== G1-MAR · Marca · inicio ===== */}
      <MarcaFiltro
        marcas={marcas}
        marcaSeleccionada={marcaSeleccionada}
        onSeleccionarMarca={setMarcaSeleccionada}
        cargando={cargandoMarcas}
        error={errorMarcas}
      />
      {/* ===== G1-MAR · Marca · fin ===== */}

      {isLoading ? (
        <article className={styles.statusCard} role="status">
          Cargando productos del catálogo...
        </article>
      ) : null}

      {error ? (
        <article className={`${styles.statusCard} ${styles.statusError}`} role="alert">
          {error}
        </article>
      ) : null}

      {isEmpty ? (
        <article className={styles.statusCard}>
          No hay productos disponibles en este momento.
        </article>
      ) : null}

      {!isLoading && !error && !isEmpty && productosFiltrados.length === 0 ? (
        <article className={styles.statusCard}>
          No hay productos para la marca seleccionada.
        </article>
      ) : null}

      {!isLoading && !error && !isEmpty ? (
        <div className={styles.vitrinaGrid}>
          {productosFiltrados.map((producto) => (
            <ProductCard
              key={producto.id}
              nombre={producto.nombre}
              marca={producto.marca}
              categoria={producto.categoria}
              imagen={producto.imagen}
            />
          ))}
        </div>
      ) : null}

      <PresentacionesTabla />
    </section>
  )
}

export default CatalogoPage