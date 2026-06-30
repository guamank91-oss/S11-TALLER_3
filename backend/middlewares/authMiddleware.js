const jwt = require('jsonwebtoken');
const SECRET_KEY = 'super_secret_jwt_key_for_workshop'; // Debe coincidir con el del controlador

const verificarToken = (req, res, next) => {
    // 1. Obtener el token del header (Formato: "Bearer <token>")
    const header = req.header('Authorization');
    if (!header) {
        return res.status(401).json({ error: 'Acceso denegado. No se proporcionó un token.' });
    }

    const token = header.split(' ')[1];
    if (!token) {
        return res.status(401).json({ error: 'Acceso denegado. Formato de token inválido.' });
    }

    try {
        // 2. Validar el token usando la clave secreta
        const payloadDecodificado = jwt.verify(token, SECRET_KEY);
        
        // 3. Guardar los datos del usuario en la request para usarlos en el endpoint protegido
        req.usuario = payloadDecodificado;
        
        // 4. Continuar hacia la ruta protegida
        next();
    } catch (error) {
        // Si el token expiró o fue modificado
        return res.status(401).json({ error: 'Token inválido o expirado.' });
    }
};

module.exports = verificarToken;
