const mongoose = require('mongoose');
const hotelSchema = new mongoose.Schema({
  name: String,
  location: String,
  price: Number,
  image: String,
  guideAvailable: Boolean,
  comboEligible: Boolean
});
module.exports = mongoose.model('Hotel', hotelSchema);