const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const habitacionesRoutes = require('./routes/habitaciones');
const huespedesRoutes = require('./routes/huespedes');
const reservasRoutes = require('./routes/reservas');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// Rutas
app.use('/habitaciones', habitacionesRoutes);
app.use('/huespedes', huespedesRoutes);
app.use('/reservas', reservasRoutes);

// Inicio del servidor
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en puerto ${PORT}`);
});
