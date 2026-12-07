import { Empresa, Estudiante, Usuario } from '../models/relaciones.js'
import RepositoryBase from './RepositoryBase.js'

const repoUsuario = new RepositoryBase(Usuario)

const incluirPerfil = [
  { model: Estudiante, as: 'estudiante', include: [
    { association: 'habilidades', separate: true },
    { association: 'experiencias', separate: true },
    { association: 'enlaces', separate: true },
  ] },
  { model: Empresa, as: 'empresa' },
]

export function buscarUsuarioPorCorreo(correo) {
  return repoUsuario.findOne({
    where: { correo: correo.trim().toLowerCase() },
    include: incluirPerfil,
  })
}

export function buscarUsuarioPorId(id) {
  return repoUsuario.findById(id, { include: incluirPerfil })
}

export function crearUsuario(datos, opciones = {}) {
  return repoUsuario.create(datos, opciones)
}

export function actualizarClave(id, claveHash, opciones = {}) {
  return repoUsuario.update({ claveHash }, { where: { id }, ...opciones })
}
