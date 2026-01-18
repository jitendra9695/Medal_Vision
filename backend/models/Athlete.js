const mongoose = require('mongoose');

const athleteSchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: String, required: true },
  sport: { type: String, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Mixed'] },
  medals: {
    gold: { type: Number, default: 0 },
    silver: { type: Number, default: 0 },
    bronze: { type: Number, default: 0 },
    total: { type: Number, default: 0 }
  },
  participations: [{
    year: Number,
    city: String,
    event: String,
    medal: { type: String, enum: ['Gold', 'Silver', 'Bronze', null] },
    result: String
  }],
  personalBest: String,
  worldRecords: { type: Number, default: 0 },
  activeYears: { type: String, default: '' },
  dateOfBirth: Date,
  achievements: [String]
}, { 
  timestamps: true 
});

// Index for better performance
athleteSchema.index({ country: 1, sport: 1 });
athleteSchema.index({ name: 1 });

module.exports = mongoose.model('Athlete', athleteSchema);