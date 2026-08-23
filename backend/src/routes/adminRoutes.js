const express = require('express');
const { 
  getUsers, 
  getUser, 
  getUserCars, 
  updateUserStatus, 
  deleteUser, 
  getAllCars, 
  deleteCar, 
  updateCarStatus, 
  getDashboardStats 
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

// Protect all routes and require 'admin' role
router.use(protect);
router.use(authorize('admin'));

// Dashboard Stats
router.get('/stats', getDashboardStats);

// Users Management
router.get('/users', getUsers);
router.get('/users/:id/cars', getUserCars);

router.route('/users/:id')
  .get(getUser)
  .delete(deleteUser);

router.patch('/users/:id/status', updateUserStatus);

// Cars Management
router.route('/cars')
  .get(getAllCars);

router.route('/cars/:id')
  .delete(deleteCar);

router.patch('/cars/:id/status', updateCarStatus);

module.exports = router;
