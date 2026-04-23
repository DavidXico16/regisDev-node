const express = require('express');
const regisDevRouter = require('./routes/regisDev.route');

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware para parsear JSON
app.use(express.json());

// Rutas
app.use('/', regisDevRouter);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
