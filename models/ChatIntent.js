const mongoose = require('mongoose');

const chatIntentSchema = new mongoose.Schema({
  keywords: [String], // e.g. ['mathura', 'guide']
  reply: String
});

module.exports = mongoose.model('ChatIntent', chatIntentSchema);