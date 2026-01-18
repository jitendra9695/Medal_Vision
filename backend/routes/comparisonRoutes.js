// 📄 FILE: backend/routes/comparisonRoutes.js
const express = require('express');
const router = express.Router();
const OlympicsData = require('../models/OlympicsData');

// Compare two countries
router.get('/compare', async (req, res) => {
  try {
    const { countryA, countryB, startYear = 2000, endYear = 2020 } = req.query;

    console.log(`🔍 Comparing ${countryA} vs ${countryB}`);

    // Get data for both countries
    const [dataA, dataB] = await Promise.all([
      OlympicsData.find({
        country: countryA,
        year: { $gte: parseInt(startYear), $lte: parseInt(endYear) }
      }).sort({ year: 1 }),
      
      OlympicsData.find({
        country: countryB,
        year: { $gte: parseInt(startYear), $lte: parseInt(endYear) }
      }).sort({ year: 1 })
    ]);

    // Calculate comparison metrics
    const comparison = {
      countryA: {
        name: countryA,
        data: dataA,
        totalMedals: dataA.reduce((sum, item) => sum + item.total, 0),
        goldMedals: dataA.reduce((sum, item) => sum + item.gold, 0),
        averageMedals: dataA.length > 0 ? dataA.reduce((sum, item) => sum + item.total, 0) / dataA.length : 0
      },
      countryB: {
        name: countryB,
        data: dataB,
        totalMedals: dataB.reduce((sum, item) => sum + item.total, 0),
        goldMedals: dataB.reduce((sum, item) => sum + item.gold, 0),
        averageMedals: dataB.length > 0 ? dataB.reduce((sum, item) => sum + item.total, 0) / dataB.length : 0
      },
      commonYears: findCommonYears(dataA, dataB)
    };

    res.json({ success: true, comparison });
    
  } catch (error) {
    console.error('Comparison error:', error);
    res.status(500).json({ error: 'Comparison failed' });
  }
});

// Helper function to find common years
function findCommonYears(dataA, dataB) {
  const yearsA = dataA.map(item => item.year);
  const yearsB = dataB.map(item => item.year);
  return yearsA.filter(year => yearsB.includes(year));
}

module.exports = router;