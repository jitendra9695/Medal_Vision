import React, { useState } from 'react';
import { TrendingUp, DollarSign, Home, Award, Users, CloudSnow, Brain } from 'lucide-react';

const PredictionForm = ({ 
  country, 
  setCountry, 
  gdp, 
  setGdp, 
  population, 
  setPopulation,
  sportsBudget,
  setSportsBudget,
  isHostNation,
  setIsHostNation,
  pastMedals,
  setPastMedals,
  athleteCount,
  setAthleteCount,
  climateFactor,
  setClimateFactor,
  onPredict, 
  onReset, 
  isLoading,
  useML,
  setUseML,
  algorithm
}) => {

  const handleSubmit = (e) => {
    e.preventDefault();
    onPredict(useML); // Pass ML flag
  };

  return (
    <div className="prediction-form">
      <div className="form-header">
        <h2><TrendingUp size={24} /> Medal Prediction 2028</h2>
        <div className="ml-toggle-section">
          <div className="algorithm-toggle">
            <label className="toggle-label">
              <input 
                type="checkbox" 
                checked={useML}
                onChange={(e) => setUseML(e.target.checked)}
                disabled={isLoading}
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">
                {useML ? '🤖 AI ML Model' : '📊 Enhanced Algorithm'}
              </span>
            </label>
          </div>
          
          {algorithm && (
            <div className="current-algorithm">
              <span className="algo-badge">
                {algorithm.includes('ML') ? '🤖' : '📊'} {algorithm}
              </span>
            </div>
          )}
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        {/* Basic Info */}
        <div className="form-row">
          <div className="form-group">
            <label>Select Country:</label>
            <select 
              value={country} 
              onChange={(e) => setCountry(e.target.value)}
              required
              disabled={isLoading}
            >
              <option value="India">India</option>
              <option value="United States">United States</option>
              <option value="China">China</option>
              <option value="Japan">Japan</option>
              <option value="Germany">Germany</option>
              <option value="Australia">Australia</option>
              <option value="Netherlands">Netherlands</option>
              <option value="Argentina">Argentina</option>
            </select>
          </div>

          <div className="form-group">
            <label><Home size={16} /> Host Nation?</label>
            <select 
              value={isHostNation} 
              onChange={(e) => setIsHostNation(e.target.value)}
              disabled={isLoading}
            >
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>
          </div>
        </div>

        {/* Economic Factors */}
        <div className="form-row">
          <div className="form-group">
            <label><DollarSign size={16} /> GDP ($ Trillion):</label>
            <input 
              type="number" 
              step="0.1"
              value={gdp} 
              onChange={(e) => setGdp(e.target.value)}
              required
              disabled={isLoading}
              min="0.1"
              max="100"
              placeholder="e.g., 3.8"
            />
            <small className="input-help">
              Current GDP in trillions (India: 3.8, USA: 25.5, China: 18.0)
            </small>
          </div>

          <div className="form-group">
            <label><DollarSign size={16} /> Sports Budget ($ Billion):</label>
            <input 
              type="number" 
              step="0.1"
              value={sportsBudget} 
              onChange={(e) => setSportsBudget(e.target.value)}
              required
              disabled={isLoading}
              min="0.1"
              max="50"
              placeholder="e.g., 0.5"
            />
            <small className="input-help">
              Annual sports investment in billions
            </small>
          </div>
        </div>

        {/* Demographic Factors */}
        <div className="form-row">
          <div className="form-group">
            <label><Users size={16} /> Population (Millions):</label>
            <input 
              type="number" 
              value={population} 
              onChange={(e) => setPopulation(e.target.value)}
              required
              disabled={isLoading}
              min="1"
              max="2000"
              placeholder="e.g., 1420"
            />
            <small className="input-help">
              Total population in millions (India: 1420, USA: 335, China: 1412)
            </small>
          </div>

          <div className="form-group">
            <label><Users size={16} /> Athlete Count:</label>
            <input 
              type="number" 
              value={athleteCount} 
              onChange={(e) => setAthleteCount(e.target.value)}
              required
              disabled={isLoading}
              min="1"
              max="1000"
              placeholder="e.g., 120"
            />
            <small className="input-help">
              Expected athletes in 2028 Olympics
            </small>
          </div>
        </div>

        {/* Performance Factors */}
        <div className="form-row">
          <div className="form-group">
            <label><Award size={16} /> Past Medals (Last Olympics):</label>
            <input 
              type="number" 
              value={pastMedals} 
              onChange={(e) => setPastMedals(e.target.value)}
              required
              disabled={isLoading}
              min="0"
              max="200"
              placeholder="e.g., 7"
            />
            <small className="input-help">
              Medals won in last Olympics (India: 7, USA: 113, China: 88)
            </small>
          </div>

          <div className="form-group">
            <label><CloudSnow size={16} /> Climate Advantage:</label>
            <select 
              value={climateFactor} 
              onChange={(e) => setClimateFactor(e.target.value)}
              disabled={isLoading}
            >
              <option value="neutral">Neutral</option>
              <option value="favorable">Favorable</option>
              <option value="unfavorable">Unfavorable</option>
            </select>
            <small className="input-help">
              Climate suitability for Los Angeles 2028
            </small>
          </div>
        </div>

        {/* Algorithm Information */}
        <div className="algorithm-info">
          <div className="info-card">
            <h4>
              {useML ? '🤖 AI ML Model' : '📊 Enhanced Algorithm'}
            </h4>
            <p>
              {useML 
                ? 'Uses Random Forest machine learning trained on historical Olympic data with realistic country limits'
                : 'Uses enhanced statistical analysis with growth trends and multiple factors'
              }
            </p>
            <div className="feature-tags">
              {useML ? (
                <>
                  <span className="tag">🎯 Realistic Ranges</span>
                  <span className="tag">📈 Historical Patterns</span>
                  <span className="tag">🤖 AI Confidence</span>
                </>
              ) : (
                <>
                  <span className="tag">📊 Statistical Model</span>
                  <span className="tag">📈 Growth Trends</span>
                  <span className="tag">⚡ Fast Prediction</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="button-group">
          <button 
            type="submit" 
            disabled={isLoading}
            className={`predict-btn ${useML ? 'ml-btn' : ''}`}
          >
            {isLoading ? (
              <>
                <div className="button-spinner"></div>
                Predicting...
              </>
            ) : (
              <>
                {useML ? <Brain size={16} /> : <TrendingUp size={16} />}
                {useML ? 'AI Predict Medals' : 'Predict Medals'}
              </>
            )}
          </button>
          <button 
            type="button" 
            onClick={onReset}
            disabled={isLoading}
            className="reset-btn"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default PredictionForm;