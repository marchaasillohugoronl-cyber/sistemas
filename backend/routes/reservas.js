const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
  db.query('SELECT * FROM reservas', (err, results) => {
    if(err) return res.status(500).json(err);
    res.json(results);
  });
});

router.post('/', (req, res) => {
  const { id_huesped, id_habitacion, fecha_entrada, fecha_salida } = req.body;
  db.query('INSERT INTO reservas (id_huesped, id_habitacion, fecha_entrada, fecha_salida) VALUES (?, ?, ?, ?)',
    [id_huesped, id_habitacion, fecha_entrada, fecha_salida],
    (err, result) => {
      if(err) return res.status(500).json(err);
      res.json({ id: result.insertId, id_huesped, id_habitacion, fecha_entrada, fecha_salida });
  });
});

router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { id_huesped, id_habitacion, fecha_entrada, fecha_salida } = req.body;
  db.query('UPDATE reservas SET id_huesped=?, id_habitacion=?, fecha_entrada=?, fecha_salida=? WHERE id=?',
    [id_huesped, id_habitacion, fecha_entrada, fecha_salida, id],
    (err) => {
      if(err) return res.status(500).json(err);
      res.json({ id, id_huesped, id_habitacion, fecha_entrada, fecha_salida });
  });
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM reservas WHERE id=?', [id], (err) => {
    if(err) return res.status(500).json(err);
    res.json({ message: 'Reserva eliminada' });
  });
});

module.exports = router;
