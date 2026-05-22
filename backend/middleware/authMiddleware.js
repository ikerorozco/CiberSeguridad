const jwt = require('jsonwebtoken');

exports.protect = (req, res, next) => {
    let token = req.headers.authorization;
    if (!token || !token.startsWith('Bearer')) {
        return res.status(401).json({ message: 'Acceso no autorizado, falta token' });
    }

    try {
        token = token.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Guardamos los datos del token (id y role)
        next();
    } catch (error) {
        res.status(401).json({ message: 'Token inválido' });
    }
};

exports.adminOnly = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Acceso denegado: Se requieren permisos de administrador' });
    }
    next();
};