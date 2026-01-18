const mongoose = require('mongoose');

const olympicsSchema = new mongoose.Schema({
  country: { type: String, required: true },
  year: { type: Number, required: true },
  gold: { type: Number, default: 0 },
  silver: { type: Number, default: 0 },
  bronze: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  noc: { type: String }, // Country code like IND, USA
  team: { type: String } // Full country name
}, { 
  timestamps: true 
});

// Compound index for better query performance
olympicsSchema.index({ country: 1, year: 1 });

module.exports = mongoose.model('OlympicsData', olympicsSchema);