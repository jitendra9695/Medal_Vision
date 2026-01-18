import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import './AthletePerformance.css';

function AthletePerformance() {
  const [selectedCountry, setSelectedCountry] = useState('India');
  const [selectedSport, setSelectedSport] = useState('All');
  const [athleteData, setAthleteData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [countries, setCountries] = useState(['India', 'United States', 'China', 'Japan', 'Germany', 'Australia', 'Netherlands', 'Argentina']);
  const [sports, setSports] = useState(['All', 'Athletics', 'Swimming', 'Shooting', 'Wrestling', 'Boxing', 'Hockey', 'Tennis', 'Badminton', 'Gymnastics']);

  // Fetch sports list from backend on component mount
  useEffect(() => {
    const fetchSportsList = async () => {
      try {
        const response = await api.getSportsList();
        if (response.success) {
          setSports(['All', ...response.sports]);
        }
      } catch (err) {
        console.error('Failed to fetch sports list:', err);
      }
    };

    fetchSportsList();
  }, []);

  const fetchAthleteData = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      console.log(`🏃‍♂️ Fetching athletes for ${selectedCountry} - ${selectedSport}`);
      const response = await api.getAthletePerformance(selectedCountry, selectedSport);
      
      if (response.success) {
        setAthleteData(response);
        console.log(`✅ Loaded ${response.data.length} athletes`);
      } else {
        setError(response.error || 'Failed to fetch athlete data');
      }
    } catch (err) {
      setError('Failed to fetch athlete performance data');
      console.error('Athlete data error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (selectedCountry) {
      fetchAthleteData();
    }
  }, [selectedCountry, selectedSport]);

  // Format medal counts with colors
  const renderMedals = (athlete) => {
    return (
      <div className="medal-counts">
        {athlete.medals.gold > 0 && (
          <span className="medal gold">🥇 {athlete.medals.gold}</span>
        )}
        {athlete.medals.silver > 0 && (
          <span className="medal silver">🥈 {athlete.medals.silver}</span>
        )}
        {athlete.medals.bronze > 0 && (
          <span className="medal bronze">🥉 {athlete.medals.bronze}</span>
        )}
        {athlete.medals.total === 0 && (
          <span className="no-medals">No Olympic medals</span>
        )}
      </div>
    );
  };

  // Render athlete participation history
  const renderParticipation = (athlete) => {
    if (!athlete.participations || athlete.participations.length === 0) {
      return null;
    }

    return (
      <div className="participation-history">
        <strong>Olympic Appearances:</strong>
        {athlete.participations.map((participation, index) => (
          <div key={index} className="participation-item">
            <span className="participation-info">
              {participation.year} {participation.city} - {participation.event}
            </span>
            {participation.medal && (
              <span className={`medal-badge ${participation.medal.toLowerCase()}`}>
                {participation.medal}
              </span>
            )}
            {participation.result && !participation.medal && (
              <span className="result-info">({participation.result})</span>
            )}
          </div>
        ))}
      </div>
    );
  };

  // Special rendering for hockey players
  const renderHockeyPlayer = (athlete) => {
    return (
      <div className="athlete-card hockey-card">
        <div className="athlete-header">
          <h4>🏑 {athlete.name}</h4>
          <span className="sport-badge">{athlete.sport}</span>
        </div>
        
        <div className="athlete-details">
          <p><strong>Country:</strong> {athlete.country}</p>
          <p><strong>Gender:</strong> {athlete.gender || 'Not specified'}</p>
          
          <div className="medals-section">
            <strong>Olympic Medals:</strong>
            {renderMedals(athlete)}
          </div>

          {athlete.personalBest && (
            <p><strong>Personal Best:</strong> {athlete.personalBest}</p>
          )}

          {athlete.worldRecords > 0 && (
            <p><strong>World Records:</strong> {athlete.worldRecords}</p>
          )}

          {athlete.activeYears && (
            <p><strong>Active Years:</strong> {athlete.activeYears}</p>
          )}

          {renderParticipation(athlete)}

          {athlete.achievements && athlete.achievements.length > 0 && (
            <div className="achievements">
              <strong>Notable Achievements:</strong>
              <ul>
                {athlete.achievements.slice(0, 3).map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Regular rendering for other sports
  const renderAthleteCard = (athlete) => {
    const sportEmoji = getSportEmoji(athlete.sport);
    
    return (
      <div className="athlete-card">
        <div className="athlete-header">
          <h4>{sportEmoji} {athlete.name}</h4>
          <span className="sport-badge">{athlete.sport}</span>
        </div>
        
        <div className="athlete-details">
          <p><strong>Country:</strong> {athlete.country}</p>
          <p><strong>Gender:</strong> {athlete.gender || 'Not specified'}</p>
          
          <div className="medals-section">
            <strong>Olympic Medals:</strong>
            {renderMedals(athlete)}
          </div>

          {athlete.personalBest && (
            <p><strong>Personal Best:</strong> {athlete.personalBest}</p>
          )}

          {athlete.worldRecords > 0 && (
            <p><strong>World Records:</strong> {athlete.worldRecords}</p>
          )}

          {athlete.activeYears && (
            <p><strong>Active Years:</strong> {athlete.activeYears}</p>
          )}

          {renderParticipation(athlete)}

          {athlete.achievements && athlete.achievements.length > 0 && (
            <div className="achievements">
              <strong>Notable Achievements:</strong>
              <ul>
                {athlete.achievements.slice(0, 2).map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Get sport emoji
  const getSportEmoji = (sport) => {
    const emojiMap = {
      'Athletics': '🏃‍♂️',
      'Swimming': '🏊‍♂️',
      'Shooting': '🎯',
      'Wrestling': '🤼‍♂️',
      'Boxing': '🥊',
      'Hockey': '🏑',
      'Tennis': '🎾',
      'Badminton': '🏸',
      'Gymnastics': '🤸‍♂️',
      'Table Tennis': '🏓'
    };
    return emojiMap[sport] || '🏅';
  };

  return (
    <div className="athlete-performance-container">
      <h2>🏃‍♂️ Athlete Performance Analysis</h2>
      
      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <label>Select Country:</label>
          <select 
            value={selectedCountry} 
            onChange={(e) => setSelectedCountry(e.target.value)}
            disabled={isLoading}
          >
            {countries.map(country => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Select Sport:</label>
          <select 
            value={selectedSport} 
            onChange={(e) => setSelectedSport(e.target.value)}
            disabled={isLoading}
          >
            {sports.map(sport => (
              <option key={sport} value={sport}>{sport}</option>
            ))}
          </select>
        </div>

        <button 
          onClick={fetchAthleteData} 
          className="refresh-btn"
          disabled={isLoading}
        >
          {isLoading ? '⏳ Loading...' : '🔄 Refresh Data'}
        </button>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="loading-state">
          <div className="loader"></div>
          <p>Loading athlete data for {selectedCountry} {selectedSport !== 'All' ? `- ${selectedSport}` : ''}...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="error-state">
          <p>❌ {error}</p>
          <button onClick={fetchAthleteData} className="retry-btn">
            Try Again
          </button>
        </div>
      )}

      {/* Real Data Results Section */}
      {athleteData && athleteData.success && athleteData.data.length > 0 && !isLoading && !error && (
        <div className="results-section">
          <div className="results-header">
            <h3>
              {selectedSport === 'Hockey' ? '🏑' : '🏃‍♂️'} 
              Athlete Performance: {selectedCountry} 
              {selectedSport !== 'All' ? ` - ${selectedSport}` : ''}
            </h3>
            <div className="results-stats">
              <span className="stat-badge">Total Athletes: {athleteData.total}</span>
              <span className="stat-badge">
                Total Medals: {athleteData.data.reduce((sum, athlete) => sum + athlete.medals.total, 0)}
              </span>
              {selectedSport === 'Hockey' && (
                <span className="stat-badge hockey-badge">
                  Hockey Players: {athleteData.data.filter(a => a.sport === 'Hockey').length}
                </span>
              )}
            </div>
          </div>

          <div className="athlete-cards">
            {athleteData.data.map(athlete => (
              <div key={athlete._id || athlete.name}>
                {athlete.sport === 'Hockey' ? renderHockeyPlayer(athlete) : renderAthleteCard(athlete)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No Data Found */}
      {athleteData && athleteData.success && athleteData.data.length === 0 && !isLoading && !error && (
        <div className="no-data-section">
          <h3>No Athletes Found</h3>
          <p>No athletes found for {selectedCountry} {selectedSport !== 'All' ? `in ${selectedSport}` : ''}.</p>
          <p>Try selecting a different country or sport.</p>
        </div>
      )}

      {/* Initial Placeholder - Only show when no data loaded yet */}
      {!athleteData && !isLoading && !error && (
        <div className="placeholder-data">
          <h3>Featured Athletes</h3>
          <p>Select a country and sport to view real athlete data</p>
          <div className="athlete-cards">
            <div className="athlete-card">
              <h4>🇮🇳 Neeraj Chopra</h4>
              <p>Sport: Athletics (Javelin)</p>
              <p>Gold Medals: 1</p>
              <p>Best Performance: Tokyo 2020 Gold</p>
            </div>
            <div className="athlete-card hockey-card">
              <h4>🏑 Dhyan Chand</h4>
              <p>Sport: Hockey</p>
              <p>Gold Medals: 3</p>
              <p>Best Performance: Olympic Legend</p>
            </div>
            <div className="athlete-card">
              <h4>🇺🇸 Michael Phelps</h4>
              <p>Sport: Swimming</p>
              <p>Gold Medals: 23</p>
              <p>Best Performance: Multiple Olympics</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AthletePerformance;