const express = require('express'); // Importa express
const { dbConnection } = require('../database/config'); // Importa función de conexión a la DB
const cors = require('cors'); // Importa CORS para permitir orígenes cruzados
const bodyParser = require('body-parser'); // Importa body-parser para parsear JSON

class Server {
  constructor() {
    this.app = express(); // Inicializa Express
    this.port = process.env.PORT || 3000; // Puerto desde variables de entorno
    this.usuariosPath = '/api/usuarios'; // Ruta base de usuarios
    this.authPath = '/api/auth'; // Ruta base de autenticación

    this.middlewares();
    this.routes();
    this.connectDb();
  }

  listen() {
    this.app.listen(this.port, () => {
      console.log(`Escuchando en el puerto ${this.port}`); // Muestra mensaje en consola
    });
  }

  middlewares() {
    this.app.use(cors()); // Habilita CORS
    this.app.use(bodyParser.json()); // Parseo de JSON en body
    this.app.use(express.static(__dirname + '/public')); // Archivos estáticos
  }

  routes() {
    this.app.use(this.usuariosPath, require('../routes/usuarios')); // Rutas de usuarios
    this.app.use(this.authPath, require('../routes/auth')); // Rutas de auth
  }

  async connectDb() {
    await dbConnection(); // Conecta a MongoDB
  }
}

module.exports = Server; // Exporta la clase Server