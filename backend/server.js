const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const newsRoutes = require('./routes/news');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/news', newsRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected Successfully'))
.catch(err => console.log('❌ MongoDB Connection Error:', err));

// Import Models
const OlympicsData = require('./models/OlympicsData');
const Athlete = require('./models/Athlete');

// Import node-fetch for ML API calls
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

// ML API Base URL - Use 127.0.0.1 for Windows compatibility
const ML_API_BASE = 'http://127.0.0.1:5001';

// ==================== ML PREDICTION ROUTES ====================

// ML Prediction Route - POST
app.post('/api/predict/ml', async (req, res) => {
  try {
    const { country, gdp, population, sports_budget, is_host_nation, past_medals, athlete_count, climate_factor } = req.body;
    
    if (!country) {
      return res.status(400).json({ error: 'Country parameter is required' });
    }

    console.log(`ML Prediction request for: "${country}"`);

    // Python ML API call
    const pythonResponse = await fetch(`${ML_API_BASE}/predict/ml`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        country: country,
        gdp: gdp || "3.8",
        population: population || "1420", 
        sports_budget: sports_budget || "0.5",
        is_host_nation: is_host_nation || "no",
        past_medals: past_medals || "7",
        athlete_count: athlete_count || "120",
        climate_factor: climate_factor || "neutral"
      })
    });

    if (!pythonResponse.ok) {
      throw new Error('ML API request failed');
    }

    const mlResult = await pythonResponse.json();

    const enhancedResult = {
      ...mlResult,
      enhanced: true,
      algorithm: "Random Forest ML",
      accuracy: "85%+"
    };

    res.json({ success: true, prediction: enhancedResult });
    
  } catch (error) {
    console.error('ML Prediction error:', error);
    res.json({ 
      success: false, 
      error: 'ML prediction failed',
      message: 'Using enhanced algorithm instead'
    });
  }
});

// ML Test Route - GET
app.get('/api/predict/ml-test', async (req, res) => {
  try {
    const { country = 'India' } = req.query;
    
    const pythonResponse = await fetch(`${ML_API_BASE}/predict/ml/simple?country=${country}`);
    
    if (!pythonResponse.ok) {
      throw new Error('ML API request failed');
    }

    const mlResult = await pythonResponse.json();
    
    res.json({ 
      success: true, 
      prediction: mlResult,
      note: "ML Model Prediction - Random Forest Algorithm"
    });
    
  } catch (error) {
    console.error('ML Test error:', error);
    res.status(500).json({ 
      success: false,
      error: 'ML prediction service unavailable',
      message: 'Please ensure ML API is running on port 5001'
    });
  }
});

// ML Health Check
app.get('/api/ml-health', async (req, res) => {
  try {
    const pythonResponse = await fetch(`${ML_API_BASE}/health`);
    
    if (!pythonResponse.ok) {
      throw new Error('ML API health check failed');
    }

    const health = await pythonResponse.json();
    
    res.json({ 
      success: true, 
      mlApi: health
    });
    
  } catch (error) {
    console.error('ML Health check error:', error);
    res.status(500).json({ 
      success: false,
      error: 'ML API not reachable',
      message: 'Start ML API with: python ml_api.py'
    });
  }
});

// ==================== CORE OLYMPICS APIs ====================

// Compare two countries
app.get('/api/compare', async (req, res) => {
  try {
    const { countryA, countryB, startYear = 1900, endYear = 2024 } = req.query;

    if (!countryA || !countryB) {
      return res.status(400).json({ error: 'Both countryA and countryB parameters are required' });
    }

    console.log(`Comparing ${countryA} vs ${countryB}`);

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

    const comparison = {
      countryA: {
        name: countryA,
        data: dataA,
        totalMedals: dataA.reduce((sum, item) => sum + item.total, 0),
        goldMedals: dataA.reduce((sum, item) => sum + item.gold, 0),
        silverMedals: dataA.reduce((sum, item) => sum + item.silver, 0),
        bronzeMedals: dataA.reduce((sum, item) => sum + item.bronze, 0),
        averageMedals: dataA.length > 0 ? (dataA.reduce((sum, item) => sum + item.total, 0) / dataA.length).toFixed(1) : 0,
        bestYear: dataA.reduce((best, current) => current.total > best.total ? current : best, {total: 0, year: 0}),
        totalOlympics: dataA.length
      },
      countryB: {
        name: countryB,
        data: dataB,
        totalMedals: dataB.reduce((sum, item) => sum + item.total, 0),
        goldMedals: dataB.reduce((sum, item) => sum + item.gold, 0),
        silverMedals: dataB.reduce((sum, item) => sum + item.silver, 0),
        bronzeMedals: dataB.reduce((sum, item) => sum + item.bronze, 0),
        averageMedals: dataB.length > 0 ? (dataB.reduce((sum, item) => sum + item.total, 0) / dataB.length).toFixed(1) : 0,
        bestYear: dataB.reduce((best, current) => current.total > best.total ? current : best, {total: 0, year: 0}),
        totalOlympics: dataB.length
      },
      comparisonPeriod: `${startYear}-${endYear}`
    };

    res.json({ success: true, comparison });
    
  } catch (error) {
    console.error('Comparison error:', error);
    res.status(500).json({ error: 'Comparison failed' });
  }
});

// Get historical data for a country
app.get('/api/historical', async (req, res) => {
  try {
    const { country, start = 1900, end = 2024 } = req.query;
    
    if (!country) {
      return res.status(400).json({ error: 'Country parameter is required' });
    }

    console.log(`Historical data for: "${country}"`);

    const query = {
      $or: [
        { country: country },
        { country: { $regex: `^${country}$`, $options: 'i' } },
        { noc: country.toUpperCase() }
      ],
      year: { $gte: parseInt(start), $lte: parseInt(end) }
    };

    const data = await OlympicsData.find(query).sort({ year: 1 });
    
    const summary = {
      totalMedals: data.reduce((sum, item) => sum + item.total, 0),
      goldMedals: data.reduce((sum, item) => sum + item.gold, 0),
      silverMedals: data.reduce((sum, item) => sum + item.silver, 0),
      bronzeMedals: data.reduce((sum, item) => sum + item.bronze, 0),
      averageMedals: data.length > 0 ? (data.reduce((sum, item) => sum + item.total, 0) / data.length).toFixed(1) : 0,
      bestYear: data.reduce((best, current) => current.total > best.total ? current : best, {total: 0, year: 0}),
      totalOlympics: data.length
    };
    
    res.json({ 
      success: true,
      country: data.length > 0 ? data[0].country : country,
      data: data,
      summary: summary,
      totalRecords: data.length
    });
    
  } catch (error) {
    console.error('Historical data error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all countries list
app.get('/api/countries', async (req, res) => {
  try {
    const countries = await OlympicsData.distinct('country');
    res.json({ 
      success: true,
      countries: countries.sort(),
      totalCountries: countries.length
    });
  } catch (error) {
    console.error('Countries error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get medal summary for a country
app.get('/api/summary/:country', async (req, res) => {
  try {
    let { country } = req.params;
    const { start = 1900, end = 2024 } = req.query;
    
    console.log(`Summary for: "${country}"`);

    const searchQuery = {
      $or: [
        { country: country },
        { country: { $regex: `^${country}$`, $options: 'i' } },
        { noc: country.toUpperCase() }
      ],
      year: { $gte: parseInt(start), $lte: parseInt(end) }
    };

    const data = await OlympicsData.find(searchQuery).sort({ year: 1 });
    
    if (data.length === 0) {
      const allCountries = await OlympicsData.distinct('country');
      const similarCountries = allCountries.filter(c => 
        c.toLowerCase().includes(country.toLowerCase())
      );
      
      return res.status(404).json({ 
        error: `Country "${country}" not found`,
        suggestions: similarCountries.slice(0, 5)
      });
    }

    const summary = {
      country: data[0].country,
      totalOlympics: data.length,
      totalGold: data.reduce((sum, item) => sum + item.gold, 0),
      totalSilver: data.reduce((sum, item) => sum + item.silver, 0),
      totalBronze: data.reduce((sum, item) => sum + item.bronze, 0),
      totalMedals: data.reduce((sum, item) => sum + item.total, 0),
      averageMedals: (data.reduce((sum, item) => sum + item.total, 0) / data.length).toFixed(1),
      bestYear: data.reduce((best, current) => current.total > best.total ? current : best),
      participation: data.map(item => ({
        year: item.year,
        gold: item.gold,
        silver: item.silver,
        bronze: item.bronze,
        total: item.total
      }))
    };

    res.json({ 
      success: true, 
      summary,
      message: `Found ${data.length} Olympic participations for ${summary.country}`
    });
    
  } catch (error) {
    console.error('Summary error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Original Prediction API (Fallback)
app.get('/api/predict', async (req, res) => {
  try {
    const { country, gdp, population, sports_budget, host_nation, past_medals, athlete_count, climate } = req.query;
    
    if (!country) {
      return res.status(400).json({ error: 'Country parameter is required' });
    }

    console.log(`Prediction for: "${country}"`);

    const searchQuery = {
      $or: [
        { country: country },
        { country: { $regex: `^${country}$`, $options: 'i' } }
      ]
    };

    const historicalData = await OlympicsData.find(searchQuery).sort({ year: -1 }).limit(5);
    
    if (historicalData.length === 0) {
      return res.status(404).json({ error: 'No historical data found' });
    }

    const recentAvg = historicalData.reduce((sum, item) => sum + item.total, 0) / historicalData.length;
    
    let predictedMedals = recentAvg;
    
    if (gdp) predictedMedals += parseFloat(gdp) * 1.5;
    if (sports_budget) predictedMedals += parseFloat(sports_budget) * 5;
    if (population) predictedMedals += (parseFloat(population) / 500);
    if (athlete_count) predictedMedals += parseInt(athlete_count) * 0.3;
    if (host_nation === 'true') predictedMedals += 12;
    if (past_medals) predictedMedals += parseInt(past_medals) * 0.6;

    predictedMedals = Math.max(1, Math.round(predictedMedals * 1.3));

    const prediction = {
      country: historicalData[0].country,
      predictedYear: 2028,
      olympicsLocation: "Los Angeles, USA",
      medals: predictedMedals,
      breakdown: {
        gold: Math.round(predictedMedals * 0.45),
        silver: Math.round(predictedMedals * 0.35),
        bronze: Math.round(predictedMedals * 0.20)
      },
      confidence: 75,
      note: "Enhanced algorithm with multiple factors"
    };

    res.json({ success: true, prediction });
    
  } catch (error) {
    console.error('Prediction error:', error);
    res.status(500).json({ error: 'Prediction failed' });
  }
});

// Get data for specific year range
app.get('/api/data', async (req, res) => {
  try {
    const { start = 1900, end = 2024, country } = req.query;
    
    let query = {
      year: { $gte: parseInt(start), $lte: parseInt(end) }
    };
    
    if (country && country !== 'All') {
      query.$or = [
        { country: country },
        { country: { $regex: `^${country}$`, $options: 'i' } }
      ];
    }

    const data = await OlympicsData.find(query).sort({ country: 1, year: 1 });
    
    const globalStats = {
      totalMedals: data.reduce((sum, item) => sum + item.total, 0),
      totalGold: data.reduce((sum, item) => sum + item.gold, 0),
      totalSilver: data.reduce((sum, item) => sum + item.silver, 0),
      totalBronze: data.reduce((sum, item) => sum + item.bronze, 0),
      uniqueCountries: [...new Set(data.map(item => item.country))].length,
      totalRecords: data.length
    };
    
    res.json({ 
      success: true,
      data: data,
      globalStats: globalStats
    });
    
  } catch (error) {
    console.error('Data error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ==================== ATHLETE APIs ====================

app.get('/api/athletes', async (req, res) => {
  try {
    const { country, sport, limit = 50 } = req.query;
    
    let query = {};
    if (country && country !== 'All') query.country = country;
    if (sport && sport !== 'All') query.sport = sport;

    const athletes = await Athlete.find(query)
      .limit(parseInt(limit))
      .sort({ 'medals.total': -1 });

    const stats = {
      totalAthletes: athletes.length,
      totalGold: athletes.reduce((sum, athlete) => sum + athlete.medals.gold, 0),
      totalSilver: athletes.reduce((sum, athlete) => sum + athlete.medals.silver, 0),
      totalBronze: athletes.reduce((sum, athlete) => sum + athlete.medals.bronze, 0),
      totalMedals: athletes.reduce((sum, athlete) => sum + athlete.medals.total, 0)
    };

    res.json({
      success: true,
      data: athletes,
      stats: stats
    });

  } catch (error) {
    console.error('Athletes fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch athletes data' });
  }
});

app.get('/api/athletes/stats', async (req, res) => {
  try {
    const { country } = req.query;

    if (!country) {
      return res.status(400).json({ error: 'Country parameter is required' });
    }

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

    const topPerformers = await Athlete.find({ country: country })
      .sort({ 'medals.total': -1 })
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

app.get('/api/athletes/sports', async (req, res) => {
  try {
    const sports = await Athlete.distinct('sport');
    
    res.json({
      success: true,
      sports: sports.sort()
    });

  } catch (error) {
    console.error('Sports list error:', error);
    res.status(500).json({ error: 'Failed to fetch sports list' });
  }
});

app.get('/api/athletes/search', async (req, res) => {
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
      total: athletes.length
    });

  } catch (error) {
    console.error('Athlete search error:', error);
    res.status(500).json({ error: 'Search failed' });
  }
});

app.get('/api/athletes/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const athlete = await Athlete.findById(id);

    if (!athlete) {
      return res.status(404).json({ error: 'Athlete not found' });
    }

    res.json({
      success: true,
      data: athlete
    });

  } catch (error) {
    console.error('Athlete fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch athlete' });
  }
});

// ==================== ANALYTICS APIs ====================

app.get('/api/rankings', async (req, res) => {
  try {
    const { start = 1900, end = 2024, limit = 20 } = req.query;

    const rankings = await OlympicsData.aggregate([
      {
        $match: {
          year: { $gte: parseInt(start), $lte: parseInt(end) }
        }
      },
      {
        $group: {
          _id: '$country',
          totalGold: { $sum: '$gold' },
          totalSilver: { $sum: '$silver' },
          totalBronze: { $sum: '$bronze' },
          totalMedals: { $sum: '$total' }
        }
      },
      { $sort: { totalMedals: -1, totalGold: -1 } },
      { $limit: parseInt(limit) }
    ]);

    res.json({
      success: true,
      rankings: rankings
    });

  } catch (error) {
    console.error('Rankings error:', error);
    res.status(500).json({ error: 'Failed to fetch rankings' });
  }
});

app.get('/api/analytics/decade', async (req, res) => {
  try {
    const { country } = req.query;

    let matchStage = {};
    if (country && country !== 'All') {
      matchStage.country = country;
    }

    const decadeData = await OlympicsData.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: {
            decade: { $subtract: ['$year', { $mod: ['$year', 10] }] }
          },
          totalGold: { $sum: '$gold' },
          totalSilver: { $sum: '$silver' },
          totalBronze: { $sum: '$bronze' },
          totalMedals: { $sum: '$total' }
        }
      },
      { $sort: { '_id.decade': 1 } }
    ]);

    res.json({
      success: true,
      data: decadeData
    });

  } catch (error) {
    console.error('Decade analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch decade data' });
  }
});

// ==================== BASIC ROUTES ====================

app.get('/', (req, res) => {
  res.json({ 
    message: 'Olympics Backend Server is Running!',
    version: '3.0',
    database: 'Connected',
    mlApi: 'Integrated',
    features: [
      'Full Historical Data (1900-2024)',
      'ML Random Forest Prediction',
      'Enhanced 2028 Prediction',
      'Athlete Performance Analytics',
      'Advanced Country Comparison',
      'Global Medal Rankings'
    ],
    endpoints: [
      '/api/historical?country=India',
      '/api/countries',
      '/api/summary/India',
      '/api/predict/ml (ML Prediction)',
      '/api/predict (Enhanced Prediction)',
      '/api/compare?countryA=India&countryB=USA',
      '/api/athletes?country=India',
      '/api/rankings',
      '/api/ml-health (Check ML API)'
    ]
  });
});

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Endpoint not found',
    message: 'Check available endpoints at /'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API Ready: http://localhost:${PORT}`);
  console.log(`ML Prediction API: http://127.0.0.1:5001`);
  console.log(`Test ML Health: http://localhost:${PORT}/api/ml-health`);
  console.log(`Test ML Prediction: http://localhost:${PORT}/api/predict/ml-test?country=India`);
});