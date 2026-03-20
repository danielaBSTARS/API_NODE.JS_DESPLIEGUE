const { Schema, model } = require('mongoose'); // Importa Schema y model de mongoose

// Define el esquema para la colección usuarios
const UsuarioSchema = Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
  },
  email: {
    type: String,
    required: [true, 'El email es obligatorio'],
  },
  password: {
    type: String,
    required: [true, 'El password es obligatorio'],
    minlength: 3,
    maxlength: [60, 'El password debe ser de máximo 60 caracteres'],
  },
  rol: {
    type: String,
    required: true,
    enum: ['Admin', 'Usuario'],
  },
  estado: {
    type: Boolean,
    default: true,
    required: [true, 'El estado es obligatorio'],
  },
});

// Exporta el modelo Usuario usando el esquema definido
module.exports = model('Usuario', UsuarioSchema);