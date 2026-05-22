const Product = require('../models/Product');

// Crear un nuevo producto (Cabinas, Mesas, etc.)
exports.createProduct = async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        await newProduct.save();
        res.status(201).json({ message: 'Producto agregado al catálogo', data: newProduct });
    } catch (error) {
        res.status(400).json({ message: 'Error al agregar producto', error: error.message });
    }
};

// Obtener todos los productos para mostrarlos en la Landing Page
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener el catálogo', error: error.message });
    }
};