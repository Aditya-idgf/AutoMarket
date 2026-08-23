const express = require('express');
const { getCars, getCar, getCarsByBrand } = require('../controllers/carController');

const router = express.Router();

// Public routes for buyers/visitors
router.get('/', getCars);
router.get('/:id', getCar);
router.get('/brand/:brand', getCarsByBrand);

module.exports = router;
