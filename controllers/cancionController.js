const Cancion = require('../models/Cancion');
const Usuario = require('../models/Usuario');

const crearUsuario = async (req, res) => {
    try {
        const nuevoUser = new Usuario(req.body);
        await nuevoUser.save();
        res.status(201).json({ mensaje: 'Usuario creado exitosamente', data: nuevoUser });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const registrarCancion = async (req, res) => {
    try {
        const nuevaCancion = new Cancion(req.body);
        await nuevaCancion.save();
        res.status(201).json({ mensaje: 'Canción registrada con éxito', data: nuevaCancion });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const obtenerCancionesConUsuarios = async (req, res) => {
    try {
        const resultados = await Cancion.aggregate([
            {
                $lookup: {
                    from: 'usuarios',          
                    localField: 'usuario',     
                    foreignField: '_id',       
                    as: 'datosOyente'             
                }
            },
            {
                $unwind: {
                    path: '$datosOyente',
                    preserveNullAndEmptyArrays: true
                }
            }
        ]);
        res.status(200).json(resultados);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { crearUsuario, registrarCancion, obtenerCancionesConUsuarios };