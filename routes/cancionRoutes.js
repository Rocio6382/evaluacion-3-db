const express = require('express');
const router = express.Router();
const { crearUsuario, registrarCancion, obtenerCancionesConUsuarios } = require('../controllers/cancionController');

router.post('/usuarios', crearUsuario);
router.post('/canciones', registrarCancion);
router.get('/registros-completos', obtenerCancionesConUsuarios);

module.exports = router;