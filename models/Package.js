const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  title: String,
  duration: String, // e.g. "3 Nights / 4 Days"
  destinations: [String], // e.g. ["Mathura", "Vrindavan", "Agra"]
  highlights: [String],   // e.g. ["Visit Banke Bihari Temple", "Evening Aarti"]
  price: Number,          // per person
  image: String           // image URL or filename
});

module.exports = mongoose.model('Package', packageSchema);