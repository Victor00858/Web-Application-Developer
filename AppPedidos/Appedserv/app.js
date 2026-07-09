//var se usa en JS para definir variables de tipo objeto - dinámicas.
var express = require('express');
var bodyParser = require('body-parser');
var app = express();
app.use(express.json());
app.use(express.urlencoded({
    extended:true
}))

//Se van a usar las cors: cualquier ruta que se le solicite al backend, 
//va a examinar las peticiones si están autorizadas. si no existe el verbo en la última fila,
//el backend lo va a rechazar.
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Authorization, X-API-KEY, Origin, X-Requested-With, Content-Type, Accept, Access-Control-Allow-Request-Method');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
    res.header('Allow', 'GET, POST, OPTIONS, PUT, DELETE');
    next();
})

//Rutas para que queden disponibles para poderlas usar:
app.use(require('./routers/routes.js'));

//Ahora se necesita que el archivo app sea global al backend:
//por la versión, automáticamente se cambia a esta. En el video está como: module.exports = app;
module.exports = app;
//export default app; 

