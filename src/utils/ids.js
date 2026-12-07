import { randomUUID } from 'node:crypto'

// Identificador corto (prefijo + 20 caracteres hex) para que quepa en las columnas STRING(40).
export const nuevoId = (prefijo) => `${prefijo}-${randomUUID().replaceAll('-', '').slice(0, 20)}`
export const nuevoToken = () => randomUUID().replaceAll('-', '')
