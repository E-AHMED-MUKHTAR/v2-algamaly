// models/UserActivity.js
const mongoose = require('mongoose');

const UserActivitySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  // Server-side
  ip: String,
  ipInfo: { // from ip geolocation API
    country: String,
    region: String,
    city: String,
    lat: Number,
    lon: Number,
    provider: String, // e.g. ipapi.co
  },
  userAgentRaw: String,
  ua: { browser: String, os: String, device: String, engine: String }, // parsed

  // Client-side (posted from browser)
  screen: {
    width: Number,
    height: Number,
    availWidth: Number,
    availHeight: Number,
    pixelRatio: Number,
  },
  timezone: String,
  language: String,
  referrer: String,
  timezoneOffsetMinutes: Number,
  connection: { effectiveType: String, downlink: Number }, // navigator.connection (if available)
  battery: { charging: Boolean, level: Number }, // if accessible
  // fingerprint-ish fields (not unique alone): fontsCount, pluginsCount, touchSupport, etc.
  fingerprint: {
    pluginsCount: Number,
    mimeTypesCount: Number,
    touchPoints: Number,
  },

  // session / tracking
  loginAt: { type: Date, default: Date.now },
  sessionId: String, // your session id
  consent: {
    accepted: Boolean,
    acceptedAt: Date,
    policyVersion: String
  },

  // misc
  ipRepeatedCount: { type: Number, default: 1 },
}, { timestamps: true });

module.exports = mongoose.model('UserActivity', UserActivitySchema);
