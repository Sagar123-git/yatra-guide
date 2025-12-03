const express = require('express');
const router = express.Router();
const Place = require('../models/Place');

router.get('/', async (req, res) => {
  const places = await Place.find({});
  res.render('places', { places }); // Make sure view is named 'places.ejs'
});

module.exports = router;