const express = require('express');
const router = express.Router();
const Athlete = require('../models/Athlete');

// 1. Get athletes by country and sport
router.get('/athletes', async (req, res) => {
  try {
    const { country, sport, limit = 50 } = req.query;
    
    let query = {};
    if (country && country !== 'All') query.country = country;
    if (sport && sport !== 'All') query.sport = sport;

    console.log(`🔍 Fetching athletes for: ${country || 'All'} - ${sport || 'All'}`);

    const athletes = await Athlete.find(query)
      .limit(parseInt(limit))
      .sort({ 'medals.total': -1, 'medals.gold': -1 });

    res.json({
      success: true,
      data: athletes,
      total: athletes.length,
      filters: { country, sport }
    });

  } catch (error) {
    console.error('Athletes fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch athletes data' });
  }
});

// 2. Get athlete statistics by country
router.get('/athletes/stats', async (req, res) => {
  try {
    const { country } = req.query;

    if (!country) {
      return res.status(400).json({ error: 'Country parameter is required' });
    }

    console.log(`📊 Fetching athlete stats for: ${country}`);

    // Sport-wise medal distribution
    const sportStats = await Athlete.aggregate([
      { $match: { country: country } },
      {
        $group: {
          _id: '$sport',
          totalAthletes: { $sum: 1 },
          totalGold: { $sum: '$medals.gold' },
          totalSilver: { $sum: '$medals.silver' },
          totalBronze: { $sum: '$medals.bronze' },
          totalMedals: { $sum: '$medals.total' }
        }
      },
      { $sort: { totalMedals: -1 } }
    ]);

    // Top performers
    const topPerformers = await Athlete.find({ country: country })
      .sort({ 'medals.total': -1, 'medals.gold': -1 })
      .limit(10);

    res.json({
      success: true,
      country: country,
      sportStats: sportStats,
      topPerformers: topPerformers,
      summary: {
        totalAthletes: await Athlete.countDocuments({ country: country }),
        totalGold: sportStats.reduce((sum, sport) => sum + sport.totalGold, 0),
        totalMedals: sportStats.reduce((sum, sport) => sum + sport.totalMedals, 0)
      }
    });

  } catch (error) {
    console.error('Athlete stats error:', error);
    res.status(500).json({ error: 'Failed to fetch athlete statistics' });
  }
});

// 3. Get sports list
router.get('/athletes/sports', async (req, res) => {
  try {
    const sports = await Athlete.distinct('sport');
    
    res.json({
      success: true,
      sports: sports.sort(),
      totalSports: sports.length
    });

  } catch (error) {
    console.error('Sports list error:', error);
    res.status(500).json({ error: 'Failed to fetch sports list' });
  }
});

// 4. Search athletes by name
router.get('/athletes/search', async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const athletes = await Athlete.find({
      name: { $regex: query, $options: 'i' }
    }).limit(20);

    res.json({
      success: true,
      data: athletes,
      total: athletes.length,
      query: query
    });

  } catch (error) {
    console.error('Athlete search error:', error);
    res.status(500).json({ error: 'Search failed' });
  }
});

module.exports = router;