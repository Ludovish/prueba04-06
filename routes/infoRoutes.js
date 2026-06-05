const express = require('express');
const router = express.Router();
const controller = require ('.../controller/infoController');

//GET
router.get('/',controller.get);
router.get('/:id', controller.getID);

//POST
router.post('/', controller.crear);
router.put('/:id',controller.actualizar);

module.exports = { router };