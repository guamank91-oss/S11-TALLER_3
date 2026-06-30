const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

// 1. Inicializar la app de Express
const app = express();
const PORT = 5000;

// 2. Conectar a la base de datos MongoDB
connectDB();

// 3. Middlewares globales
app.use(cors()); // Permitir peticiones desde el frontend (CORS)
app.use(express.json()); // Parsear el body de las peticiones como JSON

// 4. Rutas
app.use('/api', authRoutes);

// 5. Iniciar el servidor
app.listen(PORT, () => {
    console.log(` Servidor backend corriendo en http://localhost:${PORT}`);
});
