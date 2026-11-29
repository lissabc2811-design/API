// Cambiar esta línea según el momento del taller:
const Producto = require('../models/productoModelJson');
// const Producto = require('../models/productoModelSqlite');
// const Producto = require('../models/productoModelMysql');

const listar = async (req, res) => {
  try {
    const productos = await Producto.getAll();
    res.json(productos);
  } catch (error) {
    console.error('❌ Error en listar:', error.message); // 👈 ¿existe esta línea?
    res.status(500).json({ error: error.message });
  }
};

const obtenerPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await Producto.getById(id);
    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(producto);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const crear = async (req, res) => {
  try {
    const nuevo = await Producto.create(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(error.status || 400).json({ error: error.message || 'Error al crear producto' });
  }
};

const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await Producto.update(id, req.body);
    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(producto);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    const eliminado = await Producto.remove(id);
    if (!eliminado) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
