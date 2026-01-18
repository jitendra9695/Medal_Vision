import axios from 'axios';

// REAL API ENDPOINTS - Connected to your backend
const API_BASE = 'http://localhost:5000/api';

export const api = {
  // ==================== ML PREDICTION APIs ====================

  // ML Prediction - POST request to /api/predict/ml
  getMLPrediction: async (predictionData) => {
    try {
      console.log(`🤖 Making ML prediction for ${predictionData.country}`);
      console.log('ML Inputs:', predictionData);
      
      const response = await axios.post(`${API_BASE}/predict/ml`, predictionData);
      
      console.log('✅ ML prediction received:', response.data);
      return response.data;
      
    } catch (error) {
      console.error('❌ ML Prediction API Error:', error);
      
      // Fallback to enhanced prediction
      console.log('🔄 Falling back to enhanced prediction...');
      return await api.getPrediction(
        predictionData.country,
        parseFloat(predictionData.gdp),
        parseFloat(predictionData.population),
        parseFloat(predictionData.sports_budget),
        predictionData.is_host_nation,
        parseInt(predictionData.past_medals),
        parseInt(predictionData.athlete_count),
        predictionData.climate_factor
      );
    }
  },

  // Original Enhanced Prediction - GET request to /api/predict
  getPrediction: async (country, gdp, population, sports_budget, host_nation, past_medals, athlete_count, climate) => {
    try {
      console.log(`🔮 Making Enhanced prediction for ${country}`);
      
      const params = new URLSearchParams({
        country,
        gdp,
        population,
        sports_budget,
        host_nation,
        past_medals,
        athlete_count,
        climate
      });
      
      const response = await axios.get(`${API_BASE}/predict?${params}`);
      
      console.log('✅ Enhanced prediction received:', response.data);
      return response.data;
      
    } catch (error) {
      console.error('❌ Enhanced Prediction API Error:', error);
      return await fakeApi.getPrediction(country, gdp, population, sports_budget, host_nation, past_medals, athlete_count, climate);
    }
  },

  // ML Health Check
  checkMLHealth: async () => {
    try {
      const response = await axios.get(`${API_BASE}/ml-health`);
      return response.data;
    } catch (error) {
      console.error('ML Health check error:', error);
      return { success: false, error: 'ML API not available' };
    }
  },

  // ==================== HISTORICAL DATA APIs ====================

  // Real historical data API
  getHistoricalData: async (country, startYear, endYear) => {
    try {
      console.log(`📊 Fetching real historical data for ${country} (${startYear}-${endYear})`);
      
      const response = await axios.get(
        `${API_BASE}/historical?country=${country}&start=${startYear}&end=${endYear}`
      );
      
      console.log('✅ Real historical data received:', response.data.data.length, 'records');
      return response.data;
      
    } catch (error) {
      console.error('❌ Real API Error - Using fallback data', error);
      // Fallback to fake data if real API fails
      return await fakeApi.getHistoricalData(country, startYear, endYear);
    }
  },

  // Get all countries
  getCountries: async () => {
    try {
      const response = await axios.get(`${API_BASE}/countries`);
      console.log('✅ Countries list received:', response.data.countries.length, 'countries');
      return response.data;
    } catch (error) {
      console.error('Countries API error:', error);
      return { success: false, countries: ['India', 'USA', 'China', 'Japan', 'Germany'] };
    }
  },

  // Get country summary
  getCountrySummary: async (country) => {
    try {
      const response = await axios.get(`${API_BASE}/summary/${country}`);
      return response.data;
    } catch (error) {
      console.error('Summary API error:', error);
      return { success: false, error: 'Failed to fetch country summary' };
    }
  },

  // ==================== COUNTRY COMPARISON APIs ====================

  // Country comparison function
  getComparison: async (countryA, countryB, startYear = 2000, endYear = 2020) => {
    try {
      console.log(`🌍 Comparing ${countryA} vs ${countryB}`);
      
      const response = await axios.get(
        `${API_BASE}/compare?countryA=${countryA}&countryB=${countryB}&startYear=${startYear}&endYear=${endYear}`
      );
      
      console.log('✅ Comparison data received:', response.data);
      return response.data;
      
    } catch (error) {
      console.error('❌ Comparison API Error:', error);
      return { 
        success: false, 
        error: 'Comparison failed',
        comparison: {
          countryA: { 
            name: countryA, 
            totalMedals: 0, 
            goldMedals: 0, 
            silverMedals: 0,
            bronzeMedals: 0,
            averageMedals: "0.0",
            bestYear: { year: 0, total: 0 },
            data: [] 
          },
          countryB: { 
            name: countryB, 
            totalMedals: 0, 
            goldMedals: 0, 
            silverMedals: 0,
            bronzeMedals: 0,
            averageMedals: "0.0",
            bestYear: { year: 0, total: 0 },
            data: [] 
          }
        }
      };
    }
  },

  // ==================== ATHLETE PERFORMANCE APIs ====================

  // Get athletes by country and sport
  getAthletePerformance: async (country, sport) => {
    try {
      console.log(`🏃‍♂️ Fetching athletes for: ${country} - ${sport}`);
      
      let url = `${API_BASE}/athletes`;
      const params = [];
      
      if (country && country !== 'All') params.push(`country=${country}`);
      if (sport && sport !== 'All') params.push(`sport=${sport}`);
      
      if (params.length > 0) {
        url += '?' + params.join('&');
      }
      
      const response = await axios.get(url);
      console.log('✅ Athletes data received:', response.data.data.length, 'athletes');
      return response.data;
      
    } catch (error) {
      console.error('❌ Athletes API Error:', error);
      return { 
        success: false, 
        error: 'Failed to fetch athletes data',
        data: [],
        total: 0
      };
    }
  },

  // Get athlete statistics by country
  getAthleteStats: async (country) => {
    try {
      console.log(`📊 Fetching athlete stats for: ${country}`);
      
      const response = await axios.get(`${API_BASE}/athletes/stats?country=${country}`);
      console.log('✅ Athlete stats received');
      return response.data;
      
    } catch (error) {
      console.error('❌ Athlete stats API Error:', error);
      return { 
        success: false, 
        error: 'Failed to fetch athlete statistics',
        sportStats: [],
        topPerformers: [],
        summary: { totalAthletes: 0, totalGold: 0, totalMedals: 0 }
      };
    }
  },

  // Get sports list
  getSportsList: async () => {
    try {
      console.log('🎯 Fetching sports list...');
      
      const response = await axios.get(`${API_BASE}/athletes/sports`);
      console.log('✅ Sports list received:', response.data.sports.length, 'sports');
      return response.data;
      
    } catch (error) {
      console.error('❌ Sports list API Error:', error);
      return { 
        success: false, 
        error: 'Failed to fetch sports list',
        sports: ['Athletics', 'Swimming', 'Shooting', 'Wrestling', 'Boxing', 'Hockey', 'Tennis', 'Badminton'],
        totalSports: 8
      };
    }
  },

  // Search athletes by name
  searchAthletes: async (query) => {
    try {
      console.log(`🔍 Searching athletes for: ${query}`);
      
      const response = await axios.get(`${API_BASE}/athletes/search?query=${query}`);
      console.log('✅ Athlete search results:', response.data.data.length, 'results');
      return response.data;
      
    } catch (error) {
      console.error('❌ Athlete search API Error:', error);
      return { 
        success: false, 
        error: 'Search failed',
        data: [],
        total: 0
      };
    }
  },

  // ==================== ANALYTICS APIs ====================

  // Get global rankings
  getRankings: async (startYear = 1900, endYear = 2024, limit = 20) => {
    try {
      const response = await axios.get(
        `${API_BASE}/rankings?start=${startYear}&end=${endYear}&limit=${limit}`
      );
      return response.data;
    } catch (error) {
      console.error('Rankings API error:', error);
      return { success: false, error: 'Failed to fetch rankings' };
    }
  },

  // Get decade-wise analytics
  getDecadeAnalytics: async (country = 'All') => {
    try {
      const response = await axios.get(`${API_BASE}/analytics/decade?country=${country}`);
      return response.data;
    } catch (error) {
      console.error('Decade analytics API error:', error);
      return { success: false, error: 'Failed to fetch decade data' };
    }
  }
};

// Fallback fake API (only if real API fails)
const fakeApi = {
  getHistoricalData: async (country, startYear, endYear) => {
    console.log(`[FAKE FALLBACK] Historical data for ${country}`);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const years = [2012, 2016, 2020];
    const data = years.map(year => ({
      year,
      country,
      gold: Math.floor(Math.random() * 3),
      silver: Math.floor(Math.random() * 3),
      bronze: Math.floor(Math.random() * 2),
      total: Math.floor(Math.random() * 5) + 1
    }));
    
    return { data };
  },
  
  getPrediction: async (country, gdp, population, sportsBudget, isHostNation, pastMedals, athleteCount, climateFactor) => {
    console.log(`[FAKE FALLBACK] Prediction for ${country}`);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const baseMedals = Math.floor(parseFloat(gdp) / 0.5) + Math.floor(parseFloat(population) / 200);
    const predictedMedals = Math.max(1, baseMedals + Math.floor(Math.random() * 5) - 2);
    
    return {
      success: true,
      prediction: {
        country: country,
        predictedYear: 2028,
        olympicsLocation: "Los Angeles, USA",
        medals: predictedMedals,
        breakdown: {
          gold: Math.floor(predictedMedals * 0.5),
          silver: Math.floor(predictedMedals * 0.3),
          bronze: Math.floor(predictedMedals * 0.2)
        },
        confidence: 65,
        factors: {
          economic: Math.floor((parseFloat(gdp) * 2 + parseFloat(sportsBudget) * 3) / 3),
          demographic: Math.floor((parseFloat(population) / 100 + parseInt(athleteCount) * 0.5) / 2),
          performance: Math.floor(parseInt(pastMedals) * 1.5),
          special: (isHostNation === 'yes' ? 15 : 0)
        },
        note: "Fallback prediction - Real API unavailable"
      }
    };
  }
};