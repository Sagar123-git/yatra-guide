 const express = require('express');
const router = express.Router();
const Guide = require('../models/Guide');
const Booking = require('../models/Booking');

router.get('/', async (req, res) => {
  const guides = await Guide.find({});
  const bookings = await Booking.find({});
  res.render('admin', { guides, bookings });
});

module.exports = router;