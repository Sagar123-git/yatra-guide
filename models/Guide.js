const mongoose = require('mongoose');

const guideSchema = new mongoose.Schema({
  name: String,
  photo: String,
  aadhaarVerified: Boolean,
  languages: [String],
  experience: String,
  bio: String,
  guideId: String,location: String,
  rating: Number,
  documents: [String],
  isVerified: Boolean
});

module.exports = mongoose.model('Guide', guideSchema);
//const mongoose = require('mongoose');

 