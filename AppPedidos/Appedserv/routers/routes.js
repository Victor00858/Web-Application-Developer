//Se define configuración de las rutas
const { Router } = require('express'); //express permite definir rutas en el servidor backend.
var controllerMenu=require('../controllers/controllerMenu');
const router = Router();

//Se crea una ruta inicial que apunte al modelo creado. Se importa el controlador 
//porque contiene todas las peticiones a la BD.
router.get('/prueba', controllerMenu.prueba);
router.post('/crear', controllerMenu.saveMenu); //Post porque es nuevo.
router.get('/buscar/:id', controllerMenu.buscarData);
router.get('/buscarall/:idb?', controllerMenu.listarAllData); //el ? significa que el parámetro es opcional.
router.delete('/borraMenu/:id', controllerMenu.deleteMenu);
router.put('/actualizaMenu/:id', controllerMenu.updateMenu);  //Put porque va hacer una actualización.


//se exporta para poder tener acceso a las rutas en cualquier parte del proyecto.
//export default router; estaba en el pdf.
module.exports = router;
