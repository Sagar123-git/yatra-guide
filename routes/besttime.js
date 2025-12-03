const express = require('express');
const router = express.Router();
const MonthWeather = require('../models/MonthWeather');

router.get('/', async (req, res) => {
  const months = await MonthWeather.find({});
  res.render('besttime', { months });
});

module.exports = router;