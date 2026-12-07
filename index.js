import app from './app.js'
import { sequelize } from './src/models/relaciones.js'

async function main() {
  try {
    const init = process.argv[2]

    if (init) await sequelize.sync({ force: true })
    else await sequelize.sync({ force: false })
    console.log('Base de datos sincronizada')

    const PORT = process.env.PORT || 3005

    app.listen(PORT, () => {
      console.log('Aplicación corriendo en el puerto ' + PORT)
    })
  } catch (error) {
    console.error(error)
  }
}

if (!process.env.VERCEL) main()

export default app
