const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener todas las habitaciones
router.get('/', (req, res) => {
  db.query('SELECT * FROM habitaciones', (err, results) => {
    if(err) return res.status(500).json(err);
    res.json(results);
  });
});

// Crear habitación
router.post('/', (req, res) => {
  const { numero, tipo, precio, estado } = req.body;
  db.query('INSERT INTO habitaciones (numero, tipo, precio, estado) VALUES (?, ?, ?, ?)',
    [numero, tipo, precio, estado],
    (err, result) => {
      if(err) return res.status(500).json(err);
      res.json({ id: result.insertId, numero, tipo, precio, estado });
  });
});

// Actualizar habitación
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { numero, tipo, precio, estado } = req.body;
  db.query('UPDATE habitaciones SET numero=?, tipo=?, precio=?, estado=? WHERE id=?',
    [numero, tipo, precio, estado, id],
    (err) => {
      if(err) return res.status(500).json(err);
      res.json({ id, numero, tipo, precio, estado });
  });
});

// Eliminar habitación
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM habitaciones WHERE id=?', [id], (err) => {
    if(err) return res.status(500).json(err);
    res.json({ message: 'Habitación eliminada' });
  });
});

module.exports = router;
