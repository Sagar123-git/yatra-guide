const mongoose = require('mongoose');

const weatherSchema = new mongoose.Schema({
  month: String,
  high: Number,
  low: Number,
  rainDays: Number,
  recommendedStay: String
});

module.exports = mongoose.model('MonthWeather', weatherSchema);