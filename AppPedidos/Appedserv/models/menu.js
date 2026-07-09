//const { Double } = require('bson');
var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var MenuSchema=Schema({
    id:String,
    proteina:String,
    carbohidrato:String,
    ensalada:String,
    sopa:String, 
    bebida:String,
    precio:String
});

const Menu = mongoose.model('menu',MenuSchema);
//module.exports = mongoose.model('menu',MenuSchema);
module.exports = Menu;