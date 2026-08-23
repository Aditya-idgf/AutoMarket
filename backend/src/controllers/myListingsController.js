const Car = require('../models/Car');
const { successResponse, errorResponse } = require('../utils/responseHandler');

// @desc    Create a new car listing
// @route   POST /api/my-listings
// @access  Private
const createListing = async (req, res, next) => {
  try {
    // Add seller to req.body
    req.body.seller = req.user.id;

    const car = await Car.create(req.body);

    successResponse(res, 201, 'Car listing created successfully', car);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all of the user's listings
// @route   GET /api/my-listings
// @access  Private
const getSellerListings = async (req, res, next) => {
  try {
    const cars = await Car.find({ seller: req.user.id });

    successResponse(res, 200, 'Seller listings fetched successfully', cars);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single listing
// @route   GET /api/my-listings/:id
// @access  Private
const getSellerListing = async (req, res, next) => {
  try {
    const car = await Car.findOne({ _id: req.params.id, seller: req.user.id });

    if (!car) {
      return errorResponse(res, 404, 'Car listing not found or you do not have permission to view it');
    }

    successResponse(res, 200, 'Listing fetched successfully', car);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a car listing
// @route   PUT /api/my-listings/:id
// @access  Private
const updateListing = async (req, res, next) => {
  try {
    let car = await Car.findById(req.params.id);

    if (!car) {
      return errorResponse(res, 404, 'Car listing not found');
    }

    // Make sure user is car owner
    if (car.seller.toString() !== req.user.id) {
      return errorResponse(res, 403, 'User is not authorized to update this listing');
    }

    car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    successResponse(res, 200, 'Listing updated successfully', car);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a car listing
// @route   DELETE /api/my-listings/:id
// @access  Private
const deleteListing = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return errorResponse(res, 404, 'Car listing not found');
    }

    // Make sure user is car owner
    if (car.seller.toString() !== req.user.id) {
      return errorResponse(res, 403, 'User is not authorized to delete this listing');
    }

    await car.deleteOne();

    successResponse(res, 200, 'Listing deleted successfully');
  } catch (error) {
    next(error);
  }
};

// @desc    Mark a car as sold
// @route   PATCH /api/my-listings/:id/sold
// @access  Private
const markAsSold = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return errorResponse(res, 404, 'Car listing not found');
    }

    // Make sure user is car owner
    if (car.seller.toString() !== req.user.id) {
      return errorResponse(res, 403, 'User is not authorized to update this listing');
    }

    car.status = 'sold';
    await car.save();

    successResponse(res, 200, 'Listing marked as sold successfully', car);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createListing,
  getSellerListings,
  getSellerListing,
  updateListing,
  deleteListing,
  markAsSold
};
