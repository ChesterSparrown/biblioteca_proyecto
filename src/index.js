/*  esto es para hacer correr el http del localhost*/
/*  conexcion con api*/

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import librosRoutes from './routes/libros.routes.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensaje: 'Api funcionando correctamente.'
    })
});

app.use('/api/libros', librosRoutes )

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
})