const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: [true, 'Falta el nombre'] },
    rut: { type: String, required: [true, 'Falta el RUT'] },
    correo: { type: String, required: [true, 'Falta el correo'] },
    telefono: { type: String },
    fechaNacimiento: { 
        type: Date,
        validate: {
            validator: function(v) { return v < new Date(); },
            message: 'La fecha debe ser en el pasado.'
        }
    },
    nacionalidad: { 
        type: String, 
        required: true,
        uppercase: true,
        minlength: 2,
        maxlength: 2 
    },
    genero: { type: String, enum: ['M', 'F', 'O'] },
    direccion: {
        type: {
            comuna: { type: String, required: true },
            calle: { type: String, required: true },
            numero: { type: String, required: true },
            departamento: { type: String }
        },
        required: true
    },
    contrasena: { type: String, required: true },
    fechaRegistro: { type: Date, default: Date.now },
    activo: { type: Boolean, default: true }
});

usuarioSchema.pre('save', async function() {
    if (!this.isModified('contrasena')) return;
    const salt = await bcrypt.genSalt(10);
    this.contrasena = await bcrypt.hash(this.contrasena, salt);
});

module.exports = mongoose.model('Usuario', usuarioSchema);