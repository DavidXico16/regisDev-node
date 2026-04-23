const express = require('express');
const router = express.Router();
const regisDevController = require('../controllers/regisDev.controller');

router.post('/regisDev', regisDevController.regisDev);

module.exports = router;
