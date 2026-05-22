require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet'); 
const rateLimit = require('express-rate-limit'); 
const mongoSanitize = require('express-mongo-sanitize'); 
const connectDB = require('./config/db');

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const eventRoutes = require('./routes/eventRoutes');

const app = express();

// 1. Conexión a BD
connectDB();

// 2. Middlewares de Seguridad Globales (Siempre van antes de las rutas)
app.use(helmet()); 
app.use(cors());
app.use(express.json({ limit: '10kb' })); 

// Límite de peticiones: Max 100 request por 15 min por IP
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Demasiadas peticiones desde esta IP, intenta de nuevo más tarde.'
});
app.use('/api', limiter); // Ahora protege TODAS las rutas, incluyendo el login

// Parche para mongo-sanitize
app.use((req, res, next) => {
    Object.defineProperty(req, 'query', {
        value: req.query,
        writable: true,
        configurable: true,
        enumerable: true,
    });
    next();
});
app.use(mongoSanitize()); 

// 3. Rutas (Ahora sí, seguras)
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/events', eventRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Servidor seguro corriendo en el puerto ${PORT}`);
});