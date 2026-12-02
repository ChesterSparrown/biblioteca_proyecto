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

/*buscar libros por id */
export const obtenerLibroPorId = async(req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('select * from libros where id = $1', [id]);

        if (result.rows.length === 0){
            return res.status(404).json({
                mensaje: 'libro no encontrado'
            });        
        }
        res.json(result.rows[0]);
            
    } catch (error){ 
        res.status(500).json({
            mensaje: 'error al buscar libros',
            error: error.mensaje
        })
    }

}

/*crear un libro 
export const crearLibro = (req, res) => {
    try{
        const { titulo, autor, copias_dispositivos } = req.body;

        if(!titulo || autor ){
            return res.status(400).json({
                mensaje: 'el titulo o autor son obligatorios',
                error: error.mensaje
            });
        }

        if(copias_dispositivos < 0){
            return res.status()
        }

    }catch(error){

    }
} */
