const mongoose = require('mongoose');
const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  hotelId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hotel' },
  checkIn: Date,
  checkOut: Date,
  adults: Number,
  status: { type: String, default: 'Confirmed' }
});
module.exports = mongoose.model('Booking', bookingSchema);