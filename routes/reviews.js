const express = require('express');
const router = express.Router();
const Review = require('../models/Review');

router.get('/', async (req, res) => {
  const reviews = await Review.find({}).sort({ createdAt: -1 });
  res.render('reviews', { reviews });
});

router.post('/', async (req, res) => {
  const { name, rating, comment } = req.body;
  await Review.create({ name, rating, comment });
  res.redirect('/reviews');
});

module.exports = router;