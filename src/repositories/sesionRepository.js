import { Op } from 'sequelize'
import { Sesion, Usuario } from '../models/relaciones.js'
import { nuevoToken } from '../utils/ids.js'
import RepositoryBase from './RepositoryBase.js'

const repoSesion = new RepositoryBase(Sesion)

const DURACION_MS = 1000 * 60 * 60 * 24 * 7

export function crearSesion(usuarioId) {
  return repoSesion.create({
    token: nuevoToken(),
    usuarioId,
    expiraEn: new Date(Date.now() + DURACION_MS),
  })
}

export function buscarSesionValida(token) {
  return repoSesion.findOne({
    where: { token, expiraEn: { [Op.gt]: new Date() } },
    include: [{ model: Usuario, as: 'usuario' }],
  })
}

export function eliminarSesion(token) {
  return repoSesion.destroy({ where: { token } })
}

export function eliminarSesionesVencidas() {
  return repoSesion.destroy({ where: { expiraEn: { [Op.lte]: new Date() } } })
}
