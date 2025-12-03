const express = require('express');
const router = express.Router();
const Guide = require('../models/Guide');

router.get('/', async (req, res) => {
  const guides = await Guide.find({});
  res.render('guides', { guides });
});

router.get('/:id', async (req, res) => {
  const guide = await Guide.findOne({ guideId: req.params.id });
  res.render('guide-profile', { guide });
});

module.exports = router;