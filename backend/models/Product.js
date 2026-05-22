const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true },
    precio: { type: Number, required: true },
    descripcion: { type: String, required: true },
    medidas: { type: String },
    fotos: [{ type: String }], // Array de URLs de imágenes
    tags: [{ type: String }],
    color: { type: String },
    linkAmazon: { type: String },
    metodoEntrega: { type: String, default: 'A domicilio' }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);