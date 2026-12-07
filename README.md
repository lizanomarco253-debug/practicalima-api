# PrácticaLima — API

API REST de la bolsa de prácticas pre-profesionales de la Universidad de Lima (Proyecto Integrador, Programación Web, Grupo 3).

- **API desplegado:** https://proyecto-pw-pearl.vercel.app
- **Tecnologías:** Node.js, Express, Sequelize, PostgreSQL (Neon)

## Estructura

```text
app.js        Aplicación Express (entrada que usa Vercel)
index.js      Arranque local en el puerto 3005
migrate.js    Crea las tablas y carga los datos semilla
tests/        Archivos .http para probar el API (REST Client)
src/
  config/       database.js (lee DATABASE_URL)
  models/       Modelos Sequelize y relaciones
  repositories/ RepositoryBase y repositorios
  services/  controllers/  routes/
```

## Ejecución local

1. Copia `.env.example` como `.env` y coloca la cadena de conexión de Neon en `DATABASE_URL`.
2. Ejecuta:

```bash
npm install
npm run migrate
npm run dev
```

`npm run migrate -- --force` borra las tablas y vuelve a cargar los datos semilla.

## Despliegue en Vercel

Importar el repositorio (Vercel detecta Express) y agregar la variable de entorno `DATABASE_URL`.

## Integrantes

Ali Guillen Adrian · Aguayo Diego · Beltran Sebastian · Espinar Matias · Lizano Marco
