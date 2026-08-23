const express = require('express');
const { addFavourite, removeFavourite, getFavourites } = require('../controllers/favouriteController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

// Protect all routes and require 'user' role
router.use(protect);
router.use(authorize('user'));

router.get('/', getFavourites);
router.post('/:carId', addFavourite);
router.delete('/:carId', removeFavourite);

module.exports = router;
