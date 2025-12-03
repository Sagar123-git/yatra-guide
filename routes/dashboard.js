const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const User = require('../models/User');

// ✅ Dashboard view
router.get('/', async (req, res) => {
  if (!req.session.userId) return res.redirect('/auth/login');

  const user = await User.findById(req.session.userId);
  const bookings = await Booking.find({ email: user.email }).sort({ createdAt: -1 });

  res.render('dashboard', { user, bookings });
});

// ✅ Booking cancellation
router.post('/cancel/:id', async (req, res) => {
  if (!req.session.userId) return res.redirect('/auth/login');

  await Booking.findByIdAndUpdate(req.params.id, { status: "Cancelled" });
  res.redirect('/dashboard');
});

module.exports = router;