const { response } = require('express'); // Importa la función response de express
const bcrypt = require('bcryptjs'); // Importa bcryptjs para cifrar contraseñas
const Usuario = require('../modules/usuario'); // Importa el modelo de Usuario

// Controlador GET /usuarios
const usuariosGet = async (req, res = response) => {
  const { q, nombre, page = 1, limit } = req.query; // Extrae los parámetros de consulta
  const usuarios = await Usuario.find(); // Busca todos los usuarios

  return res.json({
    q,
    nombre,
    page,
    limit,
    usuarios, // Devuelve los usuarios encontrados
  });
};

// Controlador GET /usuarios/prom (promedio o ejemplo)
const PromGet = async (req, res = response) => {
  const { q, nombre, page = 1, limit } = req.query; // Extrae los parámetros de consulta
  const usuarios = await Usuario.find(); // Busca todos los usuarios
  usuarios.forEach((usuario) => console.log(usuario)); // Imprime cada usuario

  return res.json({
    msg: 'Prom API controlador',
    q,
    nombre,
    page,
    limit,
    usuarios,
  });
};

// Controlador POST /usuarios
const usuariosPost = async (req, res = response) => {
  const { nombre, email, password, rol, estado } = req.body; // Extrae datos del body
  const usuario = new Usuario({ nombre, email, password, rol, estado });

  let msg = '';
  try {
    const salt = bcrypt.genSaltSync(10); // Genera sal
    usuario.password = bcrypt.hashSync(password, salt); // Hashea la contraseña
    await usuario.save(); // Guarda usuario
    msg = 'Usuario Registrado';
  } catch (error) {
    console.error(error);
    if (error?.name === 'ValidationError') {
      msg = Object.values(error.errors).map((val) => val.message); // Mensajes de validación
    } else {
      msg = 'Error al registrar usuario';
    }
  }

  return res.json({ msg });
};

// Controlador PUT /usuarios
const usuariosPut = async (req, res = response) => {
  const { email, nombre, rol } = req.body; // Extrae datos del body
  const usuario = await Usuario.findOneAndUpdate({ email }, { nombre, rol }, { new: true });

  return res.json({
    msg: 'Usuario Modificado',
    usuario,
  });
};

// Controlador DELETE /usuarios
const usuariosDelete = async (req, res = response) => {
  const { email } = req.query; // Extrae email de consulta
  const usuario = await Usuario.findOneAndDelete({ email });

  return res.json({
    msg: 'Usuario Eliminado',
    usuario,
  });
};

module.exports = {
  usuariosGet,
  usuariosPost,
  usuariosPut,
  usuariosDelete,
  PromGet,
};