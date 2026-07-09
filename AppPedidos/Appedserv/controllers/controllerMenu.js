var Menu=require("../models/menu");
var mongoose=require("../src/conexDB/conn");


function prueba(req,res){
    res.status(200).send({
    message: 'probando una acción'
    });
}

function saveMenu(req,res){
    var miMenu= new Menu(req.body);
    miMenu.save((err,result)=>{
    res.status(200).send({message:result});
    });
}

function buscarData(req,res){
    var idMenu = req.params.id;
    Menu.findById(idMenu).exec((err,result)=>{         //método que pertenece al ORM
    if(err){
        res.status(500).send({message:'Error al momento de ejecutar la solicitud'});
    }else{
        if(!result){
            res.status(404).send({message:'El registro a buscar no se encuentra disponible'});
        }else{
            res.status(200).send({result});
            }
        }
    });
}
 
//Buscar todos los registros o buscar un registro específico.
function listarAllData(req,res){
    var idMenu = req.params.idb;        //el idb se obtiene desde la url
    if(!idMenu){                        //si no existe el id se muestran todos los registros.
        var result = Menu.find({}).sort('nombre');
    }else{
        var result = Menu.find({_id:idMenu});//en code del prof está _id: en lugar de menu:.
    }
    
    result.exec(function(err,result){
    if(err){
        res.status(500).send({message:'Error al momento de ejecutar la solicitud'});
    }else{
        if(!result){
            res.status(404).send({message:'El registro a buscar no se encuentra disponible'});
        }else{
        res.status(200).send({result});
            }
        }
    })
}

function updateMenu(req,res){
    var id = req.params.id;
    //El parámetro {new: true} obliga que si no existe se crea un nuevo.
    console.log(id, req.body);
    Menu.findOneAndUpdate({_id: id}, req.body, {new: true}, function(err, Menu) {
        if (err)
            res.send(err);
        res.json(Menu);
    }
                            );
};
 
function deleteMenu(req,res){
    var idMenu=req.params.id;
    Menu.findByIdAndRemove(idMenu, function(err, menu){
        if(err) {
            return res.json(500, { message: 'No hemos encontrado el menu' } )
        }
        else{
            if(!menu){
                res.status(404).send({message:'El registro a buscar no se encuentra disponible para ser eliminado'});
            }else{
            res.status(200).send({menu});
            }
        }
        
        //return res.json(menu)
    }                       );
}

module.exports={
    prueba,
    saveMenu,
    buscarData,
    listarAllData,
    updateMenu,
    deleteMenu
}