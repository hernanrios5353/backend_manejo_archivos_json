const express = require('express');
const router = express.Router();
const personasController = require('../controller/personas.controller');

router.get('/', personasController.listarPersonas);
router.post('/', personasController.registrarPersona);
router.put('/:id', personasController.actualizarPersona);
router.delete('/:id', personasController.eliminarPersona);


module.exports = router;