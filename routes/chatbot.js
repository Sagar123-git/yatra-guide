const express = require('express');
const router = express.Router();
const yatraGuide = require('../utils/yatraGuide');

router.post('/yatra', (req, res) => {
  const userInput = req.body.message || '';
  const response = yatraGuide(userInput);
  res.render('yatra', { userInput, response });
});

module.exports = router;