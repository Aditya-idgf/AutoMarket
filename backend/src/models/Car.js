const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  seller: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  brand: {
    type: String,
    required: [true, 'Please add a brand'],
    trim: true
  },
  model: {
    type: String,
    required: [true, 'Please add a model'],
    trim: true
  },
  manufacturingYear: {
    type: Number,
    required: [true, 'Please add a manufacturing year'],
    min: [1900, 'Year must be after 1900'],
    max: [new Date().getFullYear() + 1, 'Year cannot be in the future']
  },
  engineType: {
    type: String,
    required: [true, 'Please add an engine type']
  },
  fuelType: {
    type: String,
    required: [true, 'Please add a fuel type (e.g., Petrol, Diesel, Electric, Hybrid)']
  },
  transmission: {
    type: String,
    required: [true, 'Please add a transmission type (e.g., Manual, Automatic)']
  },
  mileage: {
    type: Number,
    required: [true, 'Please add the mileage']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  location: {
    type: String,
    required: [true, 'Please add a location']
  },
  images: {
    type: [String],
    default: []
  },
  status: {
    type: String,
    enum: ['available', 'sold', 'inactive'],
    default: 'available'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Car', carSchema);
