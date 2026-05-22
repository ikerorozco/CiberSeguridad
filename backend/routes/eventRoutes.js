const express = require('express');
const router = express.Router();
const { createEventLead, getEvents, getMyEvents, updateEventStatus } = require('../controllers/eventController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Rutas de Cliente
router.post('/book', protect, createEventLead);
router.get('/my-events', protect, getMyEvents);

// Rutas de Administrador
router.get('/', protect, adminOnly, getEvents);
router.put('/:id/status', protect, adminOnly, updateEventStatus);

module.exports = router;