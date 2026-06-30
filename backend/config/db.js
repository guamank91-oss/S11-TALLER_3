const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/auth_taller_db');
        console.log(' Conexión a MongoDB establecida exitosamente');
    } catch (error) {
        console.error(' Error conectando a MongoDB:', error.message);
        process.exit(1); // Detener la aplicación si la conexión falla
    }
};

module.exports = connectDB;
