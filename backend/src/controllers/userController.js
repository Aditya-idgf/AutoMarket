const User = require('../models/User');
const Car = require('../models/Car');
const { successResponse, errorResponse } = require('../utils/responseHandler');

// @desc    Get user profile and their active listings
// @route   GET /api/users/:id
// @access  Public
const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    // Fetch active listings for this user
    const listings = await Car.find({
      seller: req.params.id,
      status: 'available'
    }).sort({ createdAt: -1 });

    successResponse(res, 200, 'User profile fetched successfully', {
      user,
      listings
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUserProfile
};
