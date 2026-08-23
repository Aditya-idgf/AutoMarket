const Car = require('../models/Car');
const { successResponse, errorResponse } = require('../utils/responseHandler');
const { getManufacturingYearQueryFromAge } = require('../utils/ageCalculator');

// @desc    Get all available cars with filtering, sorting, and pagination
// @route   GET /api/cars
// @access  Public
const getCars = async (req, res, next) => {
  try {
    const { 
      minPrice, 
      maxPrice, 
      brand, 
      age, 
      engineType,
      fuelType,
      transmission,
      sort, 
      search,
      page = 1, 
      limit = 10 
    } = req.query;

    // Build query
    let query = { status: 'available' };

    // Price Filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Brand Filter
    if (brand) {
      query.brand = { $regex: new RegExp(`^${brand}$`, 'i') };
    }

    // Engine Type Filter
    if (engineType) {
      query.engineType = { $regex: new RegExp(`^${engineType}$`, 'i') };
    }

    // Fuel Type Filter
    if (fuelType) {
      query.fuelType = { $regex: new RegExp(`^${fuelType}$`, 'i') };
    }

    // Transmission Filter
    if (transmission) {
      query.transmission = { $regex: new RegExp(`^${transmission}$`, 'i') };
    }

    // Age Filter
    if (age) {
      const ageQuery = getManufacturingYearQueryFromAge(age);
      if (Object.keys(ageQuery).length > 0) {
        query.manufacturingYear = ageQuery;
      }
    }

    // Search (by model or brand or description)
    if (search) {
      query.$or = [
        { brand: { $regex: search, $options: 'i' } },
        { model: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Pagination setup
    const startIndex = (Number(page) - 1) * Number(limit);
    
    // Sorting setup
    let sortObj = { createdAt: -1 }; // default newest
    if (sort) {
      if (sort === 'price_asc') sortObj = { price: 1 };
      else if (sort === 'price_desc') sortObj = { price: -1 };
      else if (sort === 'newest') sortObj = { manufacturingYear: -1, createdAt: -1 };
      else if (sort === 'oldest') sortObj = { manufacturingYear: 1, createdAt: 1 };
    }

    // Execute query
    const totalCars = await Car.countDocuments(query);
    const cars = await Car.find(query)
      .populate('seller', 'name email phone')
      .sort(sortObj)
      .skip(startIndex)
      .limit(Number(limit));

    successResponse(res, 200, 'Cars fetched successfully', {
      cars,
      currentPage: Number(page),
      totalPages: Math.ceil(totalCars / Number(limit)),
      totalCars,
      limit: Number(limit)
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single car
// @route   GET /api/cars/:id
// @access  Public
const getCar = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id).populate('seller', 'name email phone');

    if (!car) {
      return errorResponse(res, 404, 'Car not found');
    }

    successResponse(res, 200, 'Car fetched successfully', car);
  } catch (error) {
    next(error);
  }
};

// @desc    Get cars by brand
// @route   GET /api/cars/brand/:brand
// @access  Public
const getCarsByBrand = async (req, res, next) => {
  try {
    const cars = await Car.find({ 
      brand: { $regex: new RegExp(`^${req.params.brand}$`, 'i') },
      status: 'available'
    }).populate('seller', 'name email phone');

    successResponse(res, 200, 'Cars by brand fetched successfully', cars);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCars,
  getCar,
  getCarsByBrand
};
