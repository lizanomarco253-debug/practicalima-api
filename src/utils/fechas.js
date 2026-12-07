export function normalizarFecha(valor) {
  if (!valor) return null
  const texto = String(valor).trim()
  if (/^\d{4}-\d{2}-\d{2}$/.test(texto)) return texto
  const partes = texto.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
  if (partes) return `${partes[3]}-${partes[2]}-${partes[1]}`
  return null
}

// Fechas en hora de Lima: el servidor de Vercel trabaja en UTC.
const ZONA = 'America/Lima'

export function fechaHoy() {
  return new Date().toLocaleDateString('en-CA', { timeZone: ZONA })
}

export function fechaHoraDemo() {
  const ahora = new Date()
  const fecha = ahora.toLocaleDateString('es-PE', { timeZone: ZONA, day: '2-digit', month: '2-digit', year: 'numeric' })
  const hora = ahora.toLocaleTimeString('es-PE', { timeZone: ZONA, hour: '2-digit', minute: '2-digit', hour12: false })
  return `${fecha} · ${hora}`
}
