const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Definir la ruta POST /login
router.post('/login', authController.login);

// Definir la ruta POST /register
router.post('/register', authController.register);

// Endpoint Protegido: Requiere un JWT válido
const verificarToken = require('../middlewares/authMiddleware');
router.get('/perfil', verificarToken, authController.getPerfilProtegido);

module.exports = router;
