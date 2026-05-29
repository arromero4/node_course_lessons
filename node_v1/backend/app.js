const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const tasksRouter = require('./routes/tasks.routes');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');
const { FRONTEND_URL, NODE_ENV } = require('./config/env');

const app = express();

// Seguridad básica con headers HTTP
app.use(helmet());

// Logs HTTP en desarrollo

if(NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Permite que el frontend consuma esta API desde otro origen
app.use(cors({
  origin: FRONTEND_URL,
}));

// Middleware para leer JSON
app.use(express.json());

// Ruta de health check
app.get("/", (req, res) => {
  res.status(200).json({
    message: "API funcionando correctamente",
  });
});

// Ruta base para tareas
app.use('/tasks', tasksRouter);

// Middleware para 404
app.use(notFound);

// Middleware global de errores
app.use(errorHandler);


  // app.listen(PORT, () => {
  //     console.log(`Servidor escuchando en http://localhost:${PORT}`)
  //   })

module.exports = app;
