const express = require('express');
const router = express.Router();
const Route = require('../models/Route');

router.get('/', async (req, res) => {
  const routes = await Route.find({});
  res.render('reach', { routes });
});

module.exports = router;