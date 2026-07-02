const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cancionRoutes = require('./routes/cancionRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect('mongodb://127.0.0.1:27017/musica_db')
    .then(() => console.log('>>> Conectado a MongoDB (musica_db)'))
    .catch(err => console.error('Error de conexión:', err));

app.use('/api', cancionRoutes);

app.listen(PORT, () => {
    console.log(`>>> Servidor corriendo en http://localhost:${PORT}`);
});