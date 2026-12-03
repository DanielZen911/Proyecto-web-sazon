/**
 * Normaliza una cadena de texto en formato Unicode NFC para preservar
 * correctamente tildes, eñes y caracteres especiales en UTF-8.
 *
 * @param {string} texto - Cadena de entrada a normalizar.
 * @returns {string} Texto normalizado en NFC y sin espacios sobrantes.
 */
export function normalizarTextoUTF8(texto = '') {
  if (typeof texto !== 'string') {
    return '';
  }

  return texto.normalize('NFC').trim();
}

/**
 * Normaliza un arreglo de categorías asegurando integridad UTF-8
 * en sus campos textuales sin mutar la colección original.
 *
 * @param {Array<{ idCategoria: number, nombreCategoria: string, descripcion?: string }>} categorias
 * @returns {Array<{ idCategoria: number, nombreCategoria: string, descripcion?: string }>}
 */
export function normalizarListadoCategorias(categorias = []) {
  if (!Array.isArray(categorias)) {
    return [];
  }

  return categorias.map((categoria) => ({
    ...categoria,
    nombreCategoria: normalizarTextoUTF8(categoria.nombreCategoria),
    ...(categoria.descripcion !== undefined && {
      descripcion: normalizarTextoUTF8(categoria.descripcion),
    }),
  }));
}