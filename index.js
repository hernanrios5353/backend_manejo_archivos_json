require('dotenv').config();

const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;

app.use('/health', (req, res)=>{
    return res.status(200).json({
        message: 'Servidor corriendo correctamente',
        body: req.body
    })
})

app.use('/personas', require('./src/routes/personas.routes'))
app.use('/notas', require('./src/routes/notas.routes'));

app.listen(PORT, (req, res) =>{
    console.log('SERVER CORRIENDO EN PUERTO ', PORT);
});