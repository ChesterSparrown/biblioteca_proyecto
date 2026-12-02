/* aqui hacemos que nos muestre las tablas de posgret en domino*/

import { pool } from '../config/db.js';

/*listar todos los libros */
export const obtenerLibros = async(req, res) => {
    try {
        const result = await pool.query('select *from libros order by id desc');
        res.json(result.rows);
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensaje: 'error al obtener libros',
            error: error.mensaje
            
        })
        

    }
      
}
