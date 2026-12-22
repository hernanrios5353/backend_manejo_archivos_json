const express = require('express');
const router = express.Router();

const notasController = require('../controller/notas.controller');

router.get('/', notasController.listarNotas);
router.get('/alumno/:id', notasController.listarNotasAlumno);
router.post('/', notasController.crearNota);
router.put('/:id', notasController.actualizarNota);
router.delete('/:id', notasController.eliminarNota);


module.exports = router;
