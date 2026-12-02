import Router from 'express';

import {
    obtenerLibros,
    obtenerLibroPorId,
    crearLibro
} from '../controllers/libros.controller.js';

const router = Router();

router.get('/', obtenerLibros);
router.get('/:id', obtenerLibroPorId);
router.post('/', crearLibro);

export default router; 