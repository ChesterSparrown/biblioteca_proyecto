import Router from 'express';

import {
    obtenerLibros,
    obtenerLibroPorId
} from '../controllers/libros.controller.js';

const router = Router();

router.get('/', obtenerLibros);
router.get('/:id', obtenerLibroPorId);

export default router; 