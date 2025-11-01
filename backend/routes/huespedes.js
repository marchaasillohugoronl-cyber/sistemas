const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
  db.query('SELECT * FROM huespedes', (err, results) => {
    if(err) return res.status(500).json(err);
    res.json(results);
  });
});

router.post('/', (req, res) => {
  const { nombre, telefono, email } = req.body;
  db.query('INSERT INTO huespedes (nombre, telefono, email) VALUES (?, ?, ?)',
    [nombre, telefono, email],
    (err, result) => {
      if(err) return res.status(500).json(err);
      res.json({ id: result.insertId, nombre, telefono, email });
  });
});

router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, telefono, email } = req.body;
  db.query('UPDATE huespedes SET nombre=?, telefono=?, email=? WHERE id=?',
    [nombre, telefono, email, id],
    (err) => {
      if(err) return res.status(500).json(err);
      res.json({ id, nombre, telefono, email });
  });
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM huespedes WHERE id=?', [id], (err) => {
    if(err) return res.status(500).json(err);
    res.json({ message: 'Huésped eliminado' });
  });
});

module.exports = router;
