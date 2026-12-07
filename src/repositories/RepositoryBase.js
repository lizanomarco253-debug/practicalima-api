// Repositorio genérico: encapsula las operaciones CRUD de un modelo de Sequelize.
// Cada repositorio concreto crea una instancia con su modelo y añade sus consultas.
export default class RepositoryBase {
  constructor(model) {
    this.model = model
  }

  findAll(options = {}) {
    return this.model.findAll(options)
  }

  findById(id, options = {}) {
    return this.model.findByPk(id, options)
  }

  findOne(options = {}) {
    return this.model.findOne(options)
  }

  count(options = {}) {
    return this.model.count(options)
  }

  create(data, options = {}) {
    return this.model.create(data, options)
  }

  update(data, options) {
    return this.model.update(data, options)
  }

  updateById(id, data, options = {}) {
    return this.model.update(data, { ...options, where: { id } })
  }

  destroy(options) {
    return this.model.destroy(options)
  }

  deleteById(id, options = {}) {
    return this.model.destroy({ ...options, where: { id } })
  }
}
