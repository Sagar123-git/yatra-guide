const mongoose = require('mongoose');

const routeSchema = new mongoose.Schema({
  from: String,
  to: String,
  distance: String,
  time: String,
  transport: String
});

module.exports = mongoose.model('Route', routeSchema);