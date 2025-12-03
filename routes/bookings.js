const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Hotel = require('../models/Hotel');

router.post('/book', async (req, res) => {
  if (!req.session.userId) return res.redirect('/login');
  const booking = new Booking({
    userId: req.session.userId,
    hotelId: req.body.hotelId,
    checkIn: req.body.checkIn,
    checkOut: req.body.checkOut,
    adults: req.body.adults
  });
  await booking.save();
  res.redirect('/my-bookings');
});

router.get('/my-bookings', async (req, res) => {
  if (!req.session.userId) return res.redirect('/login');
  const bookings = await Booking.find({ userId: req.session.userId }).populate('hotelId');
  res.render('my-bookings', { bookings });
});

module.exports = router;