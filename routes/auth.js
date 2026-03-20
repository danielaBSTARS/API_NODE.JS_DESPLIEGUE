const { Router } = require('express'); // Importa la función Router de expresspara crear un router
const router = Router(); // Crea una instancia de Router
const { login } = require('../controllers/auth'); // Importa el controlador logindesde el archivo '../controllers/auth'
// Define una ruta POST '/login' que utilizará el controlador login
router.post('/login', login);
module.exports = router; // Exporta el router para que esté disponible para otros
módulos