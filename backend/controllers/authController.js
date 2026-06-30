const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

const SECRET_KEY = 'super_secret_jwt_key_for_workshop'; // En producción, usar variables de entorno

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Validar que los campos existan
        if (!email || !password) {
            return res.status(400).json({ error: 'Email y contraseña son requeridos' });
        }

        // 2. Buscar usuario por email
        const usuario = await Usuario.findOne({ email });
        if (!usuario) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        // 3. Comparar la contraseña ingresada con la contraseña encriptada
        const isMatch = await bcrypt.compare(password, usuario.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        // 4. Generar el JSON Web Token
        const token = jwt.sign(
            { id: usuario._id, email: usuario.email },
            SECRET_KEY,
            { expiresIn: '1h' }
        );

        // 5. Responder con el token
        res.status(200).json({
            mensaje: 'Autenticación exitosa',
            token
        });

    } catch (error) {
        console.error('Error en el controlador de login:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};

const register = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Validar que los campos existan
        if (!email || !password) {
            return res.status(400).json({ error: 'Email y contraseña son requeridos' });
        }

        // 2. Verificar si el usuario ya existe
        const usuarioExistente = await Usuario.findOne({ email });
        if (usuarioExistente) {
            return res.status(400).json({ error: 'El correo electrónico ya está registrado' });
        }

        // 3. Encriptar la contraseña (salt rounds = 10)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 4. Crear el nuevo usuario
        const nuevoUsuario = new Usuario({
            email,
            password: hashedPassword
        });

        // 5. Guardar en MongoDB
        await nuevoUsuario.save();

        // 6. Responder con éxito
        res.status(201).json({
            mensaje: 'Usuario registrado exitosamente. Ahora puedes iniciar sesión.'
        });

    } catch (error) {
        console.error('Error en el controlador de registro:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};

const getPerfilProtegido = async (req, res) => {
    // Si llegamos aquí, el middleware ya validó el token y guardó los datos en req.usuario
    try {
        // Extraemos solo el id y email para la exposición (ocultamos iat y exp)
        const { id, email } = req.usuario;

        res.status(200).json({
            mensaje: '¡Acceso Concedido! Estás viendo información de una ruta protegida.',
            datosExtraidosDelToken: { id, email }
        });
    } catch (error) {
        res.status(500).json({ error: 'Error en el servidor al cargar perfil.' });
    }
};

module.exports = {
    login,
    register,
    getPerfilProtegido
};
