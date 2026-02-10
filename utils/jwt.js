const jwt = require('jsonwebtoken');

function generateToken(user) {
    if (!user || !user.id || !user.email) {
        throw new Error('Datos de usuario incompletos para generar token');
    }

    const payload = {
        sub: user.id,
        email: user.email,
        role: user.role || 'user'
    };

    return jwt.sign(payload, process.env.JWT_SECRET || 'secret_key_development', { expiresIn: '1d' });
}


function verifyToken(token) {
    if (!token) {
        throw new Error('No token provided');
    }
    return jwt.verify(token, process.env.JWT_SECRET || 'secret_key_development');
}

module.exports = { generateToken, verifyToken };
