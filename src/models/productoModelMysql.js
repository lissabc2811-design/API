const { pool } = require('../config/mysqlDb');

const getAll = async () => {
  const [rows] = await pool.query('SELECT * FROM productos');
  return rows;
};

const getById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM productos WHERE id = ?', [id]);
  return rows.length > 0 ? rows[0] : null;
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

  const query = 'INSERT INTO productos(nombre, precio, stock) VALUES (?, ?, ?)';
  console.log('Consulta', query);
  const [result] = await pool.execute(query, [nombre, Number(precio), Number(stock ?? 0)]);

  return { id: result.insertId, nombre, precio: Number(precio), stock: Number(stock ?? 0) };
};

const update = async (id, datos) => {
  const actual = await getById(id);
  if (!actual) return null;

  const actualizado = {
    ...actual,
    ...datos,
    id: actual.id
  };

  const query = 'UPDATE productos SET nombre = ?, precio = ?, stock = ? WHERE id = ?';
  await pool.execute(query, [actualizado.nombre, Number(actualizado.precio), Number(actualizado.stock ?? 0), id]);
  return actualizado;
};

const remove = async (id) => {
  const [result] = await pool.execute('DELETE FROM productos WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

module.exports = { getAll, getById, create, update, remove };
