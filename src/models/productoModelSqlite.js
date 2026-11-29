const db = require('../config/sqliteDb');

const getAll = async () => {
  return db.prepare('SELECT * FROM productos').all();
};

const getById = async (id) => {
  const stmt = db.prepare('SELECT * FROM productos WHERE id = ?');
  const producto = stmt.get(id);
  return producto || null;
};

const create = async (producto) => {
  if (!producto || typeof producto !== 'object' || Array.isArray(producto)) {
    const err = new Error('Se esperaba un objeto con nombre y precio');
    err.status = 400;
    throw err;
  }

  const { nombre, precio, stock } = producto;

  if (!nombre || precio === undefined) {
    const err = new Error('nombre y precio son obligatorios');
    err.status = 400;
    throw err;
  }

  const stmt = db.prepare('INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)');
  const info = stmt.run(nombre, Number(precio), Number(stock ?? 0));
  return { id: info.lastInsertRowid, nombre, precio: Number(precio), stock: Number(stock ?? 0) };
};

const update = async (id, datos) => {
  const actual = await getById(id);
  if (!actual) return null;

  const actualizado = {
    ...actual,
    ...datos,
    id: actual.id
  };

  const stmt = db.prepare('UPDATE productos SET nombre = ?, precio = ?, stock = ? WHERE id = ?');
  stmt.run(actualizado.nombre, Number(actualizado.precio), Number(actualizado.stock ?? 0), id);
  return actualizado;
};

const remove = async (id) => {
  const stmt = db.prepare('DELETE FROM productos WHERE id = ?');
  const info = stmt.run(id);
  return info.changes > 0;
};

module.exports = { getAll, getById, create, update, remove };
