import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import PredictionForm from './components/PredictionForm';
import HistoricalAnalysis from './components/HistoricalAnalysis';
import MedalChart from './components/MedalChart';
import DataTable from './components/DataTable';
import Loader from './components/Loader';
import CountryComparison from './components/CountryComparison/CountryComparison';
import AthletePerformance from './components/AthletePerformance/AthletePerformance';
import LiveNews from './components/LiveNews';
import { api } from './services/api';
import './App.css';

function App() {
  // Prediction states
  const [prediction, setPrediction] = useState(null);
  const [country, setCountry] = useState("India");
  const [gdp, setGdp] = useState("3.8");
  const [population, setPopulation] = useState("1420");
  const [sportsBudget, setSportsBudget] = useState("0.8");
  const [isHostNation, setIsHostNation] = useState("no");
  const [pastMedals, setPastMedals] = useState("7");
  const [athleteCount, setAthleteCount] = useState("120");
  const [climateFactor, setClimateFactor] = useState("neutral");
  const [isPredicting, setIsPredicting] = useState(false);
  const [algorithm, setAlgorithm] = useState('');
  const [useML, setUseML] = useState(true); // ML by default

  // Analysis states
  const [historicalData, setHistoricalData] = useState([]);
  const [startYear, setStartYear] = useState(2000);
  const [endYear, setEndYear] = useState(2024);
  const [analysisType, setAnalysisType] = useState("by_year");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);

  // ML Prediction handler
  const handlePredict = async (useML = true) => {
    setIsPredicting(true);
    setPrediction(null);
    setAlgorithm('');
    
    try {
      console.log(`🔄 Starting ${useML ? 'ML' : 'Enhanced'} prediction...`);
      
      let response;
      
      if (useML) {
        // ML Prediction - POST request to /api/predict/ml
        response = await api.getMLPrediction({
          country,
          gdp,
          population,
          sports_budget: sportsBudget,
          is_host_nation: isHostNation,
          past_medals: pastMedals,
          athlete_count: athleteCount,
          climate_factor: climateFactor
        });
        setAlgorithm('Random Forest ML');
      } else {
        // Enhanced Prediction - GET request to /api/predict
        response = await api.getPrediction(
          country, 
          parseFloat(gdp), 
          parseFloat(population),
          parseFloat(sportsBudget),
          isHostNation,
          parseInt(pastMedals),
          parseInt(athleteCount),
          climateFactor
        );
        setAlgorithm('Enhanced Algorithm');
      }
      
      console.log('✅ Prediction response:', response);
      
      if (response.success && response.prediction) {
        setPrediction(response.prediction);
        console.log('🎯 UI Updated with prediction results');
      } else {
        console.error('❌ Prediction failed:', response.error);
        alert(response.error || 'Prediction failed. Please try again.');
      }
      
    } catch (error) {
      console.error("❌ Prediction error:", error);
      alert("Prediction failed. Please try again.");
    } finally {
      setIsPredicting(false);
    }
  };

  // Analysis handler
  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const response = await api.getHistoricalData(country, startYear, endYear);
      setHistoricalData(response.data);
      setShowAnalysis(true);
    } catch (error) {
      console.error("Analysis error:", error);
      alert("Data analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Reset handler
  const handleReset = () => {
    setPrediction(null);
    setAlgorithm('');
    setShowAnalysis(false);
    setHistoricalData([]);
    setUseML(true); // Reset to ML by default
  };

  // Export handler
  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Year,Country,Gold,Silver,Bronze,Total\n"
      + historicalData.map(row => 
          `${row.year},${row.country},${row.gold},${row.silver},${row.bronze},${row.total}`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${country}_olympics_data.csv`);
    document.body.appendChild(link);
    link.click();
  };

  return (
    <Router>
      <div className="App">
        {/* Navigation Header */}
        <header className="main-header">
          <div className="header-content">
            <h1>🏅 Olympics Medal Predictor 2028</h1>
            <p className="demo-notice">
              2028 Los Angeles Olympics Prediction - Powered by AI & Machine Learning
            </p>
            <nav className="main-nav">
              <Link to="/" className="nav-link">🎯 Prediction</Link>
              <Link to="/compare" className="nav-link">🌍 Compare Countries</Link>
              <Link to="/athletes" className="nav-link">🏃‍♂️ Athletes</Link>
            </nav>
          </div>
        </header>

        <div className="app-main-container">
          <Routes>
            {/* Home Page - Prediction & Analysis */}
            <Route path="/" element={
              <div className="app-main">
                <div className="content-left">
                  {/* Prediction Section */}
                  <section className="section prediction-section">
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
                      isLoading={isPredicting}
                      useML={useML}
                      setUseML={setUseML}
                      algorithm={algorithm}
                    />

                    {isPredicting && (
                      <Loader message={
                        useML 
                          ? "🤖 AI is predicting medals using Random Forest..." 
                          : "📊 Predicting medals using enhanced algorithm..."
                      } />
                    )}

                    {/* PREDICTION RESULTS */}
                    {prediction && !isPredicting && (
                      <div className={`prediction-results ${algorithm.includes('ML') ? 'ml-result' : 'enhanced-result'}`}>
                        <div className="result-header">
                          <h3>
                            {algorithm.includes('ML') ? '🤖 AI Prediction' : '📊 Enhanced Prediction'}
                          </h3>
                          <div className="algorithm-badge">
                            {algorithm}
                          </div>
                        </div>
                        
                        <div className="result-card">
                          <h4>🇺🇸 {prediction.country} will win {prediction.medals} medals in 2028!</h4>
                          
                          {/* Medal Breakdown */}
                          <div className="medal-breakdown">
                            <span className="gold">🥇 Gold: {prediction.breakdown?.gold || prediction.goldMedals}</span>
                            <span className="silver">🥈 Silver: {prediction.breakdown?.silver || prediction.silverMedals}</span>
                            <span className="bronze">🥉 Bronze: {prediction.breakdown?.bronze || prediction.bronzeMedals}</span>
                          </div>
                          
                          {/* ML Specific Features */}
                          {algorithm.includes('ML') && (
                            <div className="ml-features">
                              {/* Confidence Score */}
                              <div className="confidence-meter">
                                <div className="confidence-header">
                                  <span>AI Confidence:</span>
                                  <strong>{prediction.confidence}%</strong>
                                </div>
                                <div className="confidence-bar">
                                  <div 
                                    className="confidence-fill"
                                    style={{ width: `${prediction.confidence}%` }}
                                  ></div>
                                </div>
                              </div>

                              {/* User Impact Analysis */}
                              {prediction.userImpact !== undefined && (
                                <div className="impact-analysis">
                                  <div className="impact-item">
                                    <span>Base Prediction:</span>
                                    <span>{prediction.basePrediction}</span>
                                  </div>
                                  <div className="impact-item">
                                    <span>Your Impact:</span>
                                    <span className={prediction.userImpact > 0 ? 'positive' : 'negative'}>
                                      {prediction.userImpact > 0 ? '+' : ''}{prediction.userImpact}
                                    </span>
                                  </div>
                                </div>
                              )}

                              {/* Historical Context */}
                              {prediction.historicalContext && (
                                <div className="historical-context">
                                  📊 {prediction.historicalContext}
                                </div>
                              )}
                            </div>
                          )}

                          {/* Enhanced Algorithm Features */}
                          {!algorithm.includes('ML') && prediction.factors && (
                            <div className="factor-analysis">
                              <h4>📊 Prediction Factors:</h4>
                              <div className="factor-bars">
                                <div className="factor-bar">
                                  <span className="factor-label">Historical Performance:</span>
                                  <span className="factor-value">{prediction.factors.historicalPerformance?.toFixed(1)} pts</span>
                                </div>
                                <div className="factor-bar">
                                  <span className="factor-label">Economic Factor (GDP):</span>
                                  <span className="factor-value">+{prediction.factors.economicFactor || 0} pts</span>
                                </div>
                                <div className="factor-bar">
                                  <span className="factor-label">Population Factor:</span>
                                  <span className="factor-value">+{prediction.factors.populationFactor || 0} pts</span>
                                </div>
                                <div className="factor-bar">
                                  <span className="factor-label">Athlete Factor:</span>
                                  <span className="factor-value">+{prediction.factors.athleteFactor || 0} pts</span>
                                </div>
                                <div className="factor-bar">
                                  <span className="factor-label">Host Advantage:</span>
                                  <span className="factor-value">+{prediction.factors.hostAdvantage || 0} pts</span>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Common Prediction Details */}
                          <div className="prediction-details">
                            <div className="detail-item">
                              <span>Country:</span>
                              <strong>{prediction.country}</strong>
                            </div>
                            <div className="detail-item">
                              <span>Olympics:</span>
                              <strong>{prediction.olympicsLocation} 2028</strong>
                            </div>
                            <div className="detail-item">
                              <span>Algorithm:</span>
                              <strong>{prediction.modelType || algorithm}</strong>
                            </div>
                          </div>

                          {prediction.note && (
                            <p className="prediction-note">
                              <strong>Note:</strong> {prediction.note}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </section>

                  {/* Analysis Section - Historical data only till 2024 */}
                  <section className="section analysis-section">
                    <HistoricalAnalysis
                      startYear={startYear}
                      setStartYear={setStartYear}
                      endYear={endYear}
                      setEndYear={setEndYear}
                      analysisType={analysisType}
                      setAnalysisType={setAnalysisType}
                      onAnalyze={handleAnalyze}
                      isLoading={isAnalyzing}
                    />

                    {isAnalyzing && <Loader message="Analyzing historical data..." />}

                    {showAnalysis && !isAnalyzing && historicalData.length > 0 && (
                      <div className="analysis-results">
                        <MedalChart data={historicalData} analysisType={analysisType} />
                        <DataTable data={historicalData} onExport={handleExport} />
                      </div>
                    )}
                  </section>
                </div>

                {/* Right Sidebar */}
                <div className="content-right">
                  {/* Live News Sidebar */}
                  <LiveNews />
                  
                  {/* Additional Sidebar Widgets */}
                  <div className="sidebar-widget">
                    <h4>🏆 Current Medal Count</h4>
                    <div className="medal-count-widget">
                      <div className="country-medal">
                        <span className="country-flag">🇺🇸</span>
                        <span className="country-name">United States</span>
                        <span className="medal-total">113</span>
                      </div>
                      <div className="country-medal">
                        <span className="country-flag">🇨🇳</span>
                        <span className="country-name">China</span>
                        <span className="medal-total">88</span>
                      </div>
                      <div className="country-medal">
                        <span className="country-flag">🇯🇵</span>
                        <span className="country-name">Japan</span>
                        <span className="medal-total">58</span>
                      </div>
                      <div className="country-medal">
                        <span className="country-flag">🇮🇳</span>
                        <span className="country-name">India</span>
                        <span className="medal-total">7</span>
                      </div>
                    </div>
                    <p className="widget-note">Tokyo 2020 Olympic results</p>
                  </div>

                  <div className="sidebar-widget">
                    <h4>📅 Upcoming Events</h4>
                      <div className="event-item">
                        <span className="event-date">Jul 14, 2028</span>
                        <span className="event-name">LA Olympics Opening</span>
                      </div>
                  </div>
                </div>
              </div>
            } />

            {/* Country Comparison Page */}
            <Route path="/compare" element={
              <div className="full-width-page">
                <CountryComparison />
              </div>
            } />

            {/* Athlete Performance Page */}
            <Route path="/athletes" element={
              <div className="full-width-page">
                <AthletePerformance />
              </div>
            } />
          </Routes>
        </div>

        {/* Footer */}
        <footer className="main-footer">
          <div className="footer-content">
            <p>🏅 Olympics Medal Predictor 2028 - AI Powered Predictions</p>
            <p className="footer-links">
              <a href="#" className="footer-link">About</a> • 
              <a href="#" className="footer-link">Contact</a> • 
              <a href="#" className="footer-link">Privacy Policy</a> • 
              <a href="#" className="footer-link">Terms of Service</a>
            </p>
            <p className="footer-copyright">© 2024 Olympics Medal Predictor. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;