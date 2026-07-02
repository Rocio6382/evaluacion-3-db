const mongoose = require('mongoose');

const cancionSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    artista: { type: String, required: true },
    album: { type: String },
    genero: { type: String },
    duracion: { type: String }, 
    anio: { type: Number },
    idioma: { type: String },
    plataforma: { type: String }, 
    favorita: { type: Boolean, default: false },
    usuario: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Usuario', 
        required: true 
    }
});

module.exports = mongoose.model('Cancion', cancionSchema);