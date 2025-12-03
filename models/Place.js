// models/Place.js
const mongoose = require('mongoose');

const placeSchema = new mongoose.Schema({
  name: String,
  description: String,
  image: String,
  location: String
});

module.exports = mongoose.model('Place', placeSchema);