//2. Se configura el punto de entrada.. se utilizan la rutas.
var app = require('./app'); //importamos la librería app.
var moongose = require('./src/conexDB/conn');

const express = require('express');
const cors = require("cors");

app.use(cors());

app.use(express.json());

var port = 4000;
app.listen(port, () =>{
console.log("servidor corriendo ok")
});

