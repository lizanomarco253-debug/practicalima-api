import { Convocatoria, Empresa, Guardada } from '../models/relaciones.js'
import RepositoryBase from './RepositoryBase.js'

const repoGuardada = new RepositoryBase(Guardada)

const incluirConvocatoria = [{
  model: Convocatoria,
  as: 'convocatoria',
  include: [{ model: Empresa, as: 'empresa' }],
}]

export function listarGuardadas(estudianteId) {
  return repoGuardada.findAll({
    where: { estudianteId },
    include: incluirConvocatoria,
    order: [['fechaGuardado', 'DESC']],
  })
}

export function buscarGuardada(estudianteId, convocatoriaId) {
  return repoGuardada.findOne({ where: { estudianteId, convocatoriaId } })
}

export function crearGuardada(datos) {
  return repoGuardada.create(datos)
}

export function eliminarGuardada(estudianteId, convocatoriaId) {
  return repoGuardada.destroy({ where: { estudianteId, convocatoriaId } })
}
