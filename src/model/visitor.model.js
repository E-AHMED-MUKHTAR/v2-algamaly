const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema({
  ip: String,
  country: String,
  city: String,
  os: String,
  date: { type: Date, default: Date.now },  
  visitsCount: { type: Number, default: 1 },
     sessionStart: Date,
  sessionEnd: Date,
  sessionDuration: Number
});

module.exports = mongoose.model('Visitor', visitorSchema);

