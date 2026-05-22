const Event = require('../models/Event');

exports.createEventLead = async (req, res) => {
    try {
        const { paquete, cantidadHoras, numeroPersonas } = req.body;
        let total = 0;

        if (paquete === 'Premium') total += 7500;
        else total += 5500;

        if (cantidadHoras > 5) total += ((cantidadHoras - 5) * 1200);

        if (numeroPersonas > 100 && numeroPersonas <= 200) total += 3000;
        else if (numeroPersonas > 200 && numeroPersonas <= 300) total += 5500;
        else if (numeroPersonas > 300) total += 7500;

        const factura = { subtotal: total, anticipoRequerido: 1500, restante: total - 1500 };

        const newEvent = new Event({
            ...req.body,
            usuario: req.user.id, // Enlazamos el pedido a la cuenta
            factura 
        });

        await newEvent.save();
        res.status(201).json({ message: 'Solicitud y factura generadas', data: newEvent });
    } catch (error) {
        res.status(400).json({ message: 'Error al registrar el evento', error: error.message });
    }
};

// Obtener TODOS los eventos (Para el Admin)
exports.getEvents = async (req, res) => {
    try {
        const events = await Event.find().sort({ createdAt: -1 });
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: 'Error', error: error.message });
    }
};

// Obtener SOLO los eventos del usuario logueado (Historial)
exports.getMyEvents = async (req, res) => {
    try {
        const events = await Event.find({ usuario: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: 'Error', error: error.message });
    }
};

// Cambiar estado del evento (Admin)
exports.updateEventStatus = async (req, res) => {
    try {
        const { estado } = req.body;
        const event = await Event.findByIdAndUpdate(req.params.id, { estado }, { new: true });
        res.status(200).json(event);
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar', error: error.message });
    }
};