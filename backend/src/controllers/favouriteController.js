const Favourite = require('../models/Favourite');
const Car = require('../models/Car');
const { successResponse, errorResponse } = require('../utils/responseHandler');

// @desc    Add car to favourites
// @route   POST /api/favourites/:carId
// @access  Private
const addFavourite = async (req, res, next) => {
  try {
    const { carId } = req.params;

    // Check if car exists
    const car = await Car.findById(carId);
    if (!car) {
      return errorResponse(res, 404, 'Car not found');
    }

    // Check if already favourited
    const existingFav = await Favourite.findOne({ user: req.user.id, car: carId });
    if (existingFav) {
      return errorResponse(res, 400, 'Car is already in favourites');
    }

    const favourite = await Favourite.create({
      user: req.user.id,
      car: carId
    });

    successResponse(res, 201, 'Car added to favourites successfully', favourite);
  } catch (error) {
    next(error);
  }
};

// @desc    Remove car from favourites
// @route   DELETE /api/favourites/:carId
// @access  Private
const removeFavourite = async (req, res, next) => {
  try {
    const { carId } = req.params;

    const favourite = await Favourite.findOne({ user: req.user.id, car: carId });

    if (!favourite) {
      return errorResponse(res, 404, 'Favourite not found');
    }

    await favourite.deleteOne();

    successResponse(res, 200, 'Car removed from favourites successfully');
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's favourite cars
// @route   GET /api/favourites
// @access  Private
const getFavourites = async (req, res, next) => {
  try {
    const favourites = await Favourite.find({ user: req.user.id }).populate({
      path: 'car',
      populate: {
        path: 'seller',
        select: 'name email phone'
      }
    });

    // Extract cars from favourites array
    const cars = favourites.map(fav => fav.car);

    successResponse(res, 200, 'Favourites fetched successfully', cars);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addFavourite,
  removeFavourite,
  getFavourites
};
