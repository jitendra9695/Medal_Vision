import React, { useState } from 'react';
import PredictionForm from './PredictionForm';
import PredictionResult from './PredictionResult';

const Predictor = () => {
  // Form state
  const [country, setCountry] = useState('India');
  const [gdp, setGdp] = useState('3.8');
  const [population, setPopulation] = useState('1420');
  const [sportsBudget, setSportsBudget] = useState('0.5');
  const [isHostNation, setIsHostNation] = useState('no');
  const [pastMedals, setPastMedals] = useState('7');
  const [athleteCount, setAthleteCount] = useState('120');
  const [climateFactor, setClimateFactor] = useState('neutral');

  // Prediction state
  const [prediction, setPrediction] = useState(null);
  const [algorithm, setAlgorithm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle prediction
  const handlePredict = async (useML = true) => {
    setIsLoading(true);
    setError('');
    setAlgorithm('');

    try {
      const endpoint = useML ? '/api/predict/ml' : '/api/predict';
      const method = useML ? 'POST' : 'GET';
      
      let response;
      
      if (useML) {
        // ML Prediction - POST request
        response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            country,
            gdp,
            population,
            sports_budget: sportsBudget,
            is_host_nation: isHostNation,
            past_medals: pastMedals,
            athlete_count: athleteCount,
            climate_factor: climateFactor
          })
        });
      } else {
        // Enhanced Prediction - GET request
        const params = new URLSearchParams({
          country,
          gdp,
          population,
          sports_budget: sportsBudget,
          host_nation: isHostNation,
          past_medals: pastMedals,
          athlete_count: athleteCount,
          climate: climateFactor
        });
        
        response = await fetch(`${endpoint}?${params}`);
      }

      const data = await response.json();

      if (data.success) {
        setPrediction(data.prediction);
        setAlgorithm(useML ? 'Random Forest ML' : 'Enhanced Algorithm');
      } else {
        setError(data.error || 'Prediction failed');
      }
    } catch (err) {
      console.error('Prediction error:', err);
      setError('Failed to get prediction. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Reset form
  const handleReset = () => {
    setPrediction(null);
    setError('');
    setAlgorithm('');
    // Reset to default values
    setCountry('India');
    setGdp('3.8');
    setPopulation('1420');
    setSportsBudget('0.5');
    setIsHostNation('no');
    setPastMedals('7');
    setAthleteCount('120');
    setClimateFactor('neutral');
  };

  return (
    <div className="predictor-container">
      <div className="predictor-header">
        <h1>🎯 Olympic Medal Predictor 2028</h1>
        <p>Predict medal counts for Los Angeles 2028 Olympics using AI and historical data</p>
      </div>

      <div className="predictor-content">
        <div className="form-section">
          <PredictionForm
            country={country}
            setCountry={setCountry}
            gdp={gdp}
            setGdp={setGdp}
            population={population}
            setPopulation={setPopulation}
            sportsBudget={sportsBudget}
            setSportsBudget={setSportsBudget}
            isHostNation={isHostNation}
            setIsHostNation={setIsHostNation}
            pastMedals={pastMedals}
            setPastMedals={setPastMedals}
            athleteCount={athleteCount}
            setAthleteCount={setAthleteCount}
            climateFactor={climateFactor}
            setClimateFactor={setClimateFactor}
            onPredict={handlePredict}
            onReset={handleReset}
            isLoading={isLoading}
            predictionResult={prediction}
            algorithm={algorithm}
          />
        </div>

        <div className="result-section">
          {error && (
            <div className="error-message">
              ❌ {error}
            </div>
          )}

          {isLoading && (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Analyzing data and predicting medals...</p>
            </div>
          )}

          {prediction && (
            <PredictionResult 
              prediction={prediction}
              algorithm={algorithm}
              isLoading={isLoading}
            />
          )}

          {!prediction && !isLoading && !error && (
            <div className="empty-state">
              <div className="empty-icon">🏅</div>
              <h3>Ready to Predict</h3>
              <p>Fill in the details and click "Predict Medals" to see the 2028 Olympics forecast</p>
              <div className="feature-list">
                <div className="feature">
                  <span className="feature-icon">🤖</span>
                  <span>AI ML Predictions with Random Forest</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">📊</span>
                  <span>Enhanced Algorithm with Multiple Factors</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">🎯</span>
                  <span>Realistic Country-wise Performance Ranges</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Predictor;