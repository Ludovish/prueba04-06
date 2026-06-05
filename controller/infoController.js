const servicio = require('../services/infoService');

//Verificacion general
const get = (req, res) =>
{
    const info = servicio.getInfo();
    res.status(200).json(info);
}

//Verificacion de ID
const getID = (req, res) =>
{
    const info = servicio.getID_Info(req.params.id);
    if (!data)                    //Caso malo
    {
        return res.status(404).json({error: "No existe"});    
    }
    res.status(200).json(info);   //Caso bueno
}

//Error en caso de que falte info en creacion
const crear = (req, res) =>
{
    const { nombre, correo, telefono }= req.body;

    if (!nombre || !correo) {
        return res.status(400).json({error: "Falta rellenar campos"}); //Esto es si no rellena nombre y correo
    }

    const nuevo = servicio.crearInfo({ nombre, correo, telefono });
    res.status(201).json(nuevo);
}

const actualizar = (req, res) =>
{
    const actualizar2 = servicio.actualizarInfo(req.params.id);
    if (!actualizado2) 
    {
        return res.status(404).json({error: "error, no id"})
    }
    res.status(200).json(actualizado2);
}


module.exports = {get, getID, crear, actualizar};
