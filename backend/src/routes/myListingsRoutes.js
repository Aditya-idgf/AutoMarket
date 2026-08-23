const express = require('express');
const { 
  createListing, 
  getSellerListings, 
  getSellerListing, 
  updateListing, 
  deleteListing, 
  markAsSold 
} = require('../controllers/myListingsController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

// Protect all routes and require 'user' role
router.use(protect);
router.use(authorize('user'));

router.route('/cars')
  .post(createListing)
  .get(getSellerListings);

router.route('/cars/:id')
  .get(getSellerListing)
  .put(updateListing)
  .delete(deleteListing);

router.patch('/cars/:id/sold', markAsSold);

module.exports = router;
