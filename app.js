import express from 'express'
import cors from 'cors'
import routes from './src/routes/index.js'
import { sequelize } from './src/models/relaciones.js'
import { errorHandler, notFoundHandler } from './src/middleware/errorHandler.js'

const app = express()

app.use(express.json({ limit: '2mb' }))
app.use(cors())

// En Vercel no se ejecuta index.js: las tablas se crean (si no existen)
// la primera vez que la función recibe una petición.
let sincronizacion = null
if (process.env.VERCEL) {
  app.use(async (req, res, next) => {
    try {
      sincronizacion ??= sequelize.sync()
      await sincronizacion
      next()
    } catch (error) {
      sincronizacion = null
      next(error)
    }
  })
}

app.get('/', (req, res) => {
  return res.json({ message: 'HEALTHY', code: 200 })
})

app.use('/api', routes)

app.use(notFoundHandler)
app.use(errorHandler)

export default app
