const mongoose = require('mongoose');

const favouriteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  car: {
    type: mongoose.Schema.ObjectId,
    ref: 'Car',
    required: true
  }
}, {
  timestamps: true
});

// Ensure a user can only favourite a car once
favouriteSchema.index({ user: 1, car: 1 }, { unique: true });

module.exports = mongoose.model('Favourite', favouriteSchema);
