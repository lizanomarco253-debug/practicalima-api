import { Convocatoria, Empresa } from '../models/relaciones.js'
import RepositoryBase from './RepositoryBase.js'

const repoEmpresa = new RepositoryBase(Empresa)

export function listarEmpresas() {
  return repoEmpresa.findAll({
    include: [{ model: Convocatoria, as: 'convocatorias', attributes: ['id', 'empresaId', 'estado'], separate: true }],
    order: [['nombreComercial', 'ASC']],
  })
}

export function obtenerEmpresa(id) {
  return repoEmpresa.findById(id, {
    include: [{ model: Convocatoria, as: 'convocatorias', attributes: ['id', 'empresaId', 'estado'], separate: true }],
  })
}

export function actualizarEmpresa(id, datos) {
  return repoEmpresa.update(datos, { where: { id } })
}
