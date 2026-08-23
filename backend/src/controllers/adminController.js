const User = require('../models/User');
const Car = require('../models/Car');
const { successResponse, errorResponse } = require('../utils/responseHandler');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find({ role: 'user' });
    successResponse(res, 200, 'Users fetched successfully', users);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single user details
// @route   GET /api/admin/users/:id
// @access  Private/Admin
const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }
    successResponse(res, 200, 'User fetched successfully', user);
  } catch (error) {
    next(error);
  }
};

// @desc    Update user status (activate/suspend)
// @route   PATCH /api/admin/users/:id/status
// @access  Private/Admin
const updateUserStatus = async (req, res, next) => {
  try {
    const { isActive } = req.body;
    
    if (typeof isActive !== 'boolean') {
      return errorResponse(res, 400, 'Please provide a valid boolean for isActive');
    }

    const user = await User.findByIdAndUpdate(
      req.params.id, 
      { isActive }, 
      { new: true, runValidators: true }
    );

    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }
    
    successResponse(res, 200, `User status updated to ${isActive ? 'active' : 'suspended'}`, user);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    await user.deleteOne();
    successResponse(res, 200, 'User deleted successfully');
  } catch (error) {
    next(error);
  }
};

// @desc    Get all cars for a specific user
// @route   GET /api/admin/users/:id/cars
// @access  Private/Admin
const getUserCars = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    const cars = await Car.find({ seller: req.params.id });
    
    successResponse(res, 200, 'User cars fetched successfully', cars);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all cars (including sold/inactive)
// @route   GET /api/admin/cars
// @access  Private/Admin
const getAllCars = async (req, res, next) => {
  try {
    const cars = await Car.find().populate('seller', 'name email');
    successResponse(res, 200, 'All cars fetched successfully', cars);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete car listing
// @route   DELETE /api/admin/cars/:id
// @access  Private/Admin
const deleteCar = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);
    
    if (!car) {
      return errorResponse(res, 404, 'Car not found');
    }

    await car.deleteOne();
    successResponse(res, 200, 'Car listing deleted successfully');
  } catch (error) {
    next(error);
  }
};

// @desc    Update car status
// @route   PATCH /api/admin/cars/:id/status
// @access  Private/Admin
const updateCarStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    
    const validStatuses = ['available', 'sold', 'inactive'];
    if (!validStatuses.includes(status)) {
      return errorResponse(res, 400, 'Invalid status');
    }

    const car = await Car.findByIdAndUpdate(
      req.params.id, 
      { status }, 
      { new: true, runValidators: true }
    );

    if (!car) {
      return errorResponse(res, 404, 'Car not found');
    }

    successResponse(res, 200, 'Car status updated successfully', car);
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalAdmins = await User.countDocuments({ role: 'admin' });
    
    const totalCars = await Car.countDocuments();
    const availableCars = await Car.countDocuments({ status: 'available' });
    const soldCars = await Car.countDocuments({ status: 'sold' });

    successResponse(res, 200, 'Dashboard stats fetched successfully', {
      users: {
        total: totalUsers,
        admins: totalAdmins
      },
      cars: {
        total: totalCars,
        available: availableCars,
        sold: soldCars
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUsers,
  getUser,
  getUserCars,
  updateUserStatus,
  deleteUser,
  getAllCars,
  deleteCar,
  updateCarStatus,
  getDashboardStats
};
