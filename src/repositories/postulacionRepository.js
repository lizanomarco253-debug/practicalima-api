import { Convocatoria, Empresa, Estudiante, Habilidad, Experiencia, Enlace, NotaPostulacion, Postulacion } from '../models/relaciones.js'
import RepositoryBase from './RepositoryBase.js'

const repoPostulacion = new RepositoryBase(Postulacion)
const repoNotaPostulacion = new RepositoryBase(NotaPostulacion)

const incluirConvocatoria = [{
  model: Convocatoria,
  as: 'convocatoria',
  include: [{ model: Empresa, as: 'empresa' }],
}]

const incluirEstudiante = [{
  model: Estudiante,
  as: 'estudiante',
  include: [
    { model: Habilidad, as: 'habilidades', separate: true },
    { model: Experiencia, as: 'experiencias', separate: true },
    { model: Enlace, as: 'enlaces', separate: true },
  ],
}]

export function listarPostulacionesEstudiante(estudianteId) {
  return repoPostulacion.findAll({
    where: { estudianteId },
    include: incluirConvocatoria,
    order: [['fechaPostulacion', 'DESC'], ['id', 'ASC']],
  })
}

export function listarPostulacionesConvocatoria(convocatoriaId) {
  return repoPostulacion.findAll({
    where: { convocatoriaId },
    include: [...incluirConvocatoria, ...incluirEstudiante, { model: NotaPostulacion, as: 'nota' }],
    order: [['fechaPostulacion', 'DESC'], ['id', 'ASC']],
  })
}

export function obtenerPostulacion(id) {
  return repoPostulacion.findById(id, {
    include: [...incluirConvocatoria, ...incluirEstudiante, { model: NotaPostulacion, as: 'nota' }],
  })
}

export function buscarPostulacionEstudianteConvocatoria(estudianteId, convocatoriaId) {
  return repoPostulacion.findOne({ where: { estudianteId, convocatoriaId } })
}

export function crearPostulacion(datos, opciones = {}) {
  return repoPostulacion.create(datos, opciones)
}

export function actualizarPostulacion(id, datos) {
  return repoPostulacion.update(datos, { where: { id } })
}

export async function guardarNota({ id, empresaId, postulacionId, texto }) {
  const existente = await repoNotaPostulacion.findOne({ where: { postulacionId } })
  if (existente) {
    await existente.update({ empresaId, texto })
    return existente
  }
  return repoNotaPostulacion.create({ id, empresaId, postulacionId, texto })
}
