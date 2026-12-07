import { Enlace, Estudiante, Experiencia, Habilidad } from '../models/relaciones.js'
import RepositoryBase from './RepositoryBase.js'

const repoEstudiante = new RepositoryBase(Estudiante)
const repoHabilidad = new RepositoryBase(Habilidad)
const repoExperiencia = new RepositoryBase(Experiencia)
const repoEnlace = new RepositoryBase(Enlace)

const incluirPerfil = [
  { model: Habilidad, as: 'habilidades', separate: true },
  { model: Experiencia, as: 'experiencias', separate: true },
  { model: Enlace, as: 'enlaces', separate: true },
]

export function obtenerPerfil(id) {
  return repoEstudiante.findById(id, { include: incluirPerfil })
}

export function crearPerfil(datos, opciones = {}) {
  return repoEstudiante.create(datos, opciones)
}

export function actualizarPerfil(id, datos) {
  return repoEstudiante.update(datos, { where: { id } })
}

export async function agregarHabilidad(datos) {
  await repoHabilidad.create(datos)
  return obtenerPerfil(datos.estudianteId)
}

export async function cambiarNivelHabilidad(estudianteId, id, nivel) {
  await repoHabilidad.update({ nivel }, { where: { id, estudianteId } })
  return obtenerPerfil(estudianteId)
}

export async function eliminarHabilidad(estudianteId, id) {
  await repoHabilidad.destroy({ where: { id, estudianteId } })
  return obtenerPerfil(estudianteId)
}

export async function agregarExperiencia(datos) {
  await repoExperiencia.create(datos)
  return obtenerPerfil(datos.estudianteId)
}

export async function actualizarExperiencia(estudianteId, id, datos) {
  await repoExperiencia.update(datos, { where: { id, estudianteId } })
  return obtenerPerfil(estudianteId)
}

export async function eliminarExperiencia(estudianteId, id) {
  await repoExperiencia.destroy({ where: { id, estudianteId } })
  return obtenerPerfil(estudianteId)
}

export async function agregarEnlace(datos) {
  await repoEnlace.create(datos)
  return obtenerPerfil(datos.estudianteId)
}

export async function actualizarEnlace(estudianteId, id, datos) {
  await repoEnlace.update(datos, { where: { id, estudianteId } })
  return obtenerPerfil(estudianteId)
}

export async function eliminarEnlace(estudianteId, id) {
  await repoEnlace.destroy({ where: { id, estudianteId } })
  return obtenerPerfil(estudianteId)
}
