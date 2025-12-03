const express = require('express');
const router = express.Router();
const Hotel = require('../models/Hotel');

router.get('/', async (req, res) => {
  const hotels = await Hotel.find({});
  res.render('hotels', { hotels });
});

module.exports = router;