import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import './CountryComparison.css';

function CountryComparison() {
  const [countryA, setCountryA] = useState('India');
  const [countryB, setCountryB] = useState('United States');
  const [startYear, setStartYear] = useState(1900);
  const [endYear, setEndYear] = useState(2024);
  const [comparisonData, setComparisonData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const countries = [
    'India',
    'United States',
    'China', 
    'Japan',
    'Germany',
    'Russia',
    'Great Britain',
    'Australia',
    'Argentina',
    'South Korea',
    'Soviet Union'
  ];

  const years = [];
  for (let year = 1900; year <= 2024; year += 4) {
    years.push(year);
  }

  // Fetch comparison data when parameters change
  useEffect(() => {
    if (countryA && countryB) {
      fetchComparisonData();
    }
  }, [countryA, countryB, startYear, endYear]);

  const fetchComparisonData = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await api.getComparison(countryA, countryB, startYear, endYear);
      
      if (response.success) {
        setComparisonData(response.comparison);
      } else {
        setError(response.error || 'Comparison failed');
      }
    } catch (err) {
      setError('Failed to fetch comparison data');
      console.error('Comparison error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate medal progression over time
  const getMedalProgression = (countryData) => {
    if (!countryData || !countryData.data) return [];
    return countryData.data.map(item => ({
      year: item.year,
      total: item.total,
      gold: item.gold,
      silver: item.silver,
      bronze: item.bronze
    }));
  };

  return (
    <div className="comparison-container">
      <h2>🌍 Historical Country Comparison (1900-2024)</h2>
      
      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <label>Country A:</label>
          <select value={countryA} onChange={(e) => setCountryA(e.target.value)}>
            {countries.map(country => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Country B:</label>
          <select value={countryB} onChange={(e) => setCountryB(e.target.value)}>
            {countries.map(country => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Start Year:</label>
          <select value={startYear} onChange={(e) => setStartYear(parseInt(e.target.value))}>
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>End Year:</label>
          <select value={endYear} onChange={(e) => setEndYear(parseInt(e.target.value))}>
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="loading-state">
          <div className="loader"></div>
          <p>Comparing {countryA} vs {countryB} ({startYear}-{endYear})...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="error-state">
          <p>❌ {error}</p>
          <button onClick={fetchComparisonData} className="retry-btn">
            Try Again
          </button>
        </div>
      )}

      {/* Comparison Results */}
      {comparisonData && !isLoading && !error && (
        <div className="comparison-results">
          <h3>Historical Comparison: {countryA} vs {countryB} ({comparisonData.comparisonPeriod})</h3>
          
          <div className="stats-grid">
            {/* Country A Stats */}
            <div className="country-stats">
              <h4>🇮🇳 {comparisonData.countryA.name}</h4>
              <div className="stat-card comprehensive">
                <div className="stat-value">{comparisonData.countryA.totalMedals}</div>
                <div className="stat-label">Total Medals</div>
                <div className="stat-details">
                  <p>🥇 Gold: {comparisonData.countryA.goldMedals}</p>
                  <p>🥈 Silver: {comparisonData.countryA.silverMedals}</p>
                  <p>🥉 Bronze: {comparisonData.countryA.bronzeMedals}</p>
                  <p>📅 Olympics: {comparisonData.countryA.totalOlympics}</p>
                  <p>📊 Average: {comparisonData.countryA.averageMedals}/Olympics</p>
                  <p>🎯 Best Year: {comparisonData.countryA.bestYear.year} ({comparisonData.countryA.bestYear.total} medals)</p>
                  <p>🚀 First Olympics: {comparisonData.countryA.firstParticipation}</p>
                </div>
              </div>
            </div>

            {/* VS Separator */}
            <div className="vs-separator">
              <div className="vs-circle">VS</div>
              <div className="comparison-period">{comparisonData.comparisonPeriod}</div>
            </div>

            {/* Country B Stats */}
            <div className="country-stats">
              <h4>🇺🇸 {comparisonData.countryB.name}</h4>
              <div className="stat-card comprehensive">
                <div className="stat-value">{comparisonData.countryB.totalMedals}</div>
                <div className="stat-label">Total Medals</div>
                <div className="stat-details">
                  <p>🥇 Gold: {comparisonData.countryB.goldMedals}</p>
                  <p>🥈 Silver: {comparisonData.countryB.silverMedals}</p>
                  <p>🥉 Bronze: {comparisonData.countryB.bronzeMedals}</p>
                  <p>📅 Olympics: {comparisonData.countryB.totalOlympics}</p>
                  <p>📊 Average: {comparisonData.countryB.averageMedals}/Olympics</p>
                  <p>🎯 Best Year: {comparisonData.countryB.bestYear.year} ({comparisonData.countryB.bestYear.total} medals)</p>
                  <p>🚀 First Olympics: {comparisonData.countryB.firstParticipation}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Winner Declaration */}
          <div className="winner-declaration">
            {comparisonData.countryA.totalMedals > comparisonData.countryB.totalMedals ? (
              <div className="winner">
                <h3>🎉 {comparisonData.countryA.name} Leads!</h3>
                <p>By {comparisonData.countryA.totalMedals - comparisonData.countryB.totalMedals} medals</p>
              </div>
            ) : comparisonData.countryB.totalMedals > comparisonData.countryA.totalMedals ? (
              <div className="winner">
                <h3>🎉 {comparisonData.countryB.name} Leads!</h3>
                <p>By {comparisonData.countryB.totalMedals - comparisonData.countryA.totalMedals} medals</p>
              </div>
            ) : (
              <div className="winner">
                <h3>⚖️ It's a Tie!</h3>
                <p>Both countries have {comparisonData.countryA.totalMedals} medals</p>
              </div>
            )}
          </div>

          {/* Historical Timeline */}
          <div className="historical-timeline">
            <h4>📈 Historical Medal Progression</h4>
            <div className="timeline-grid">
              {comparisonData.countryA.data.map((yearData, index) => (
                <div key={yearData.year} className="timeline-item">
                  <div className="year">{yearData.year}</div>
                  <div className="country-a-medals">
                    <span className="medal-count">{yearData.total}</span>
                    <div className="medal-dots">
                      {[...Array(yearData.gold)].map((_, i) => <span key={i} className="gold-dot">●</span>)}
                      {[...Array(yearData.silver)].map((_, i) => <span key={i} className="silver-dot">●</span>)}
                      {[...Array(yearData.bronze)].map((_, i) => <span key={i} className="bronze-dot">●</span>)}
                    </div>
                  </div>
                  <div className="country-b-medals">
                    <span className="medal-count">
                      {comparisonData.countryB.data[index]?.total || 0}
                    </span>
                    <div className="medal-dots">
                      {[...Array(comparisonData.countryB.data[index]?.gold || 0)].map((_, i) => <span key={i} className="gold-dot">●</span>)}
                      {[...Array(comparisonData.countryB.data[index]?.silver || 0)].map((_, i) => <span key={i} className="silver-dot">●</span>)}
                      {[...Array(comparisonData.countryB.data[index]?.bronze || 0)].map((_, i) => <span key={i} className="bronze-dot">●</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CountryComparison;