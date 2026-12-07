import { Sequelize } from 'sequelize'
import pg from 'pg'

// En local se lee el archivo .env (si existe). En Vercel la variable
// DATABASE_URL se configura en Settings > Environment Variables.
try {
  process.loadEnvFile()
} catch {
  // Sin archivo .env: se usan las variables del entorno.
}

const url = process.env.DATABASE_URL || ''

// Respaldo para desarrollo con PostgreSQL local
const hostname = 'localhost'
const username = 'postgres'
const password = 'postgres'
const database = 'proyecto_pw_db'
const port = 5432
const dialect = 'postgres'

const sequelize = url
  ? new Sequelize(url, {
      dialect,
      dialectModule: pg,
      dialectOptions: {
        ssl: { require: true, rejectUnauthorized: false },
      },
      pool: { max: 2 },
      logging: false,
    })
  : new Sequelize(database, username, password, {
      host: hostname,
      port,
      dialect,
      dialectModule: pg,
      logging: false,
    })

export default sequelize
