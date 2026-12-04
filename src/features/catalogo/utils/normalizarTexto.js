// ===== G1-MAR · Marca · inicio =====
export function normalizarNFC(texto = '') {
  return String(texto).trim().normalize('NFC')
}

export function normalizarBusquedaNFD(texto = '') {
  return String(texto)
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}
// ===== G1-MAR · Marca · fin =====