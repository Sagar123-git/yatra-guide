const express = require('express');
const router = express.Router();
const Package = require('../models/Package');

router.get('/', async (req, res) => {
  const packages = await Package.find({});
  res.render('packages', { packages });
});

module.exports = router;