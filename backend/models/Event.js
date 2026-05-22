const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    estado: { type: String, enum: ['Pendiente', 'Aceptado', 'Rechazado', 'Saldado'], default: 'Pendiente' },
    nombre: { type: String, required: true, trim: true },
    telefono: { type: String, required: true, trim: true },
    correo: { type: String, required: true, trim: true, lowercase: true }, 
    fechaEvento: { type: Date, required: true }, 
    tipoEvento: { type: String, required: true }, 
    espacio: { type: String, enum: ['Interior', 'Exterior'], required: true }, 
    cantidadHoras: { type: Number, required: true, min: 1 }, 
    numeroPersonas: { type: Number, required: true }, 
    direccion: { type: String, required: true },
    paquete: { type: String, enum: ['Basico', 'Premium'], default: 'Basico' }, 
    factura: { type: Object } 
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);