const { act } = require('react');
const infoData = require('../data/infoData');

//Obtener general
const getInfo = () => 
{
    return infoData;
};

//Obtener mediante ID
const getID_Info = (id) => 
{
    return infoData.find(item => item.id === parseInt(id));
};

// Crear
const crearInfo = (nuevaInfo) => 
{
    nuevaInfo.id = Date.now(); //Deberia generar una id unica
    infoData.push(nuevaInfo);
    return nuevaInfo;
};

//actualizar
const actualizarInfo = (id, infoActualizada) =>
{
    const i = infoData.findIndex(item => item.id === parseInt(id));
    if (i !== -1) {
        infoData[i] = 
        {
            ...infoData[i], ...infoActualizada, id: parseInt(id)
        };
        return infoData[i];
    }
    return null;
}

module.exports = {getInfo, getID_Info, crearInfo, actualizarInfo};


