const autenticacion = (req, res, next) =>
{
    const token = req.headers['auth'];

    //si no hay token se rechaza
    if (token!== 'super_duper_clave') {
        return res.status(404).json({error: 'malo pa fuera'});
    }
    next();
}

module.exports = autenticacion;