const logger = (req, res, next) =>
{
    console.log(`[INFO] Petición recibida: ${req.method} a la ruta ${req.url}`);
    next(); //Esto para que no se quede trabado.
}

module.exports = logger;