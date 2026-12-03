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

/*crear un libro */
export const crearLibro = async(req, res) => {
    try{
        const { titulo, autor, copias_dispositivo } = req.body;

        if(!titulo || !autor ) {
            return res.status(400).json({
                mensaje: 'el titulo o autor son obligatorios',
                
            });
        }

        if(copias_dispositivo < 0 ){
            return res.status(400).json({
                mensaje: 'las copias disponibles no pueden ser negativas'
            });
        }
         
        const result = await pool.query('insert into libros (titulo, autor, copias_dispositivo) values ($1, $2, $3) RETURNING *',
            [titulo, autor, copias_dispositivo ?? 1] );

        res.status(201).json(result.rows[0]);

    }catch(error){
        res.status(500).json({
            mensaje: 'error al crear libro',
            error: error.mensaje
        })

    }
} 


/* actualizar libro*/
export const actualizarLibro = async(req, res) => {
    try {
      const { id } = req.params;  
      const { titulo, autor, copias_dispositivo } = req.body;

       if(!titulo || !autor) {
            return res.status(400).json({
                mensaje: 'el titulo o autor son obligatorios.'
                
            });
        }
        
        const result = await pool.query('update libros set titulo = $1, autor = $2, copias_dispositivo = $3 where id = $4 RETURNING *',
            [titulo, autor, copias_dispositivo, id]);

        if(result.rows.length === 0) {
            return res.status(404).json({
                mensaje: 'libro no encontrado: parte de actualizacion'
            });        
        }
        
        res.json(result.rows[0]);

    } catch (error) {
         res.status(503).json({
            mensaje: 'error al actulizar libro',
            error: error.mensaje
        })
    }
}

/* eliminar libro(eliminacion fisica)---buscar eliminacion logica*/

export const eliminarLibro = async(req, res) =>{
    try {
        const { id } = req.params;
        const result = await pool.query('delete from libros where id = $1 RETURNING *', [id]);
        
        if(result.rows.length === 0) {
            return res.status(404).json({
                mensaje: 'libro no encontrado: parte de eliminacion'
            });        
        }

        res.json({
            mensaje: 'libro eliminado correctamente.',
            libro: result.rows[0]
        });

    } catch (error) {
           res.status(503).json({
            mensaje: 'error al eliminar libro',
            error: error.mensaje
        })
    }
}


