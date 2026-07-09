const mongoose = require('mongoose');
mongoose.connect("mongodb+srv://admin:admin@cluster0.eaxhy.mongodb.net/myFirstDatabase", {
    useNewUrlParser: true,
    //useCreateIndex: true,
    useUnifiedTopology: true,
    //useFindAndModify: false,
}, (err, res) => {
    if (err) {
        throw err;
    } else {
        console.log('La conexion a la base de datos fue correcta...')
    }
});
module.exports = mongoose;