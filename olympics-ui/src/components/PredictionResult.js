import React from 'react';
import { Target, Award, TrendingUp, Brain, Zap, BarChart3 } from 'lucide-react';

const PredictionResult = ({ prediction, algorithm, isLoading }) => {
  if (!prediction) return null;

  const isML = algorithm?.includes('ML');

  return (
    <div className={`prediction-result ${isML ? 'ml-result' : 'enhanced-result'}`}>
      <div className="result-header">
        <div className="algorithm-tag">
          {isML ? <Brain size={18} /> : <BarChart3 size={18} />}
          {algorithm}
        </div>
        <h3>🏅 2028 Olympics Prediction</h3>
      </div>

      <div className="prediction-card">
        <div className="medal-prediction">
          <div className="total-medals">
            <Target size={24} />
            <span className="medal-count">{prediction.medals}</span>
            <span className="medal-label">Total Medals</span>
          </div>
          
          <div className="medal-breakdown">
            <div className="medal-type gold">
              <Award size={16} />
              <span>{prediction.breakdown?.gold || prediction.goldMedals} Gold</span>
            </div>
            <div className="medal-type silver">
              <Award size={16} />
              <span>{prediction.breakdown?.silver || prediction.silverMedals} Silver</span>
            </div>
            <div className="medal-type bronze">
              <Award size={16} />
              <span>{prediction.breakdown?.bronze || prediction.bronzeMedals} Bronze</span>
            </div>
          </div>
        </div>

        {/* ML Specific Features */}
        {isML && prediction.userImpact !== undefined && (
          <div className="ml-features">
            <div className="confidence-meter">
              <div className="confidence-header">
                <TrendingUp size={16} />
                <span>Confidence: {prediction.confidence}%</span>
              </div>
              <div className="confidence-bar">
                <div 
                  className="confidence-fill"
                  style={{ width: `${prediction.confidence}%` }}
                ></div>
              </div>
            </div>

            <div className="impact-analysis">
              <div className="impact-item">
                <span className="impact-label">Base Prediction</span>
                <span className="impact-value">{prediction.basePrediction}</span>
              </div>
              <div className="impact-item">
                <span className="impact-label">User Impact</span>
                <span className={`impact-value ${prediction.userImpact > 0 ? 'positive' : 'negative'}`}>
                  {prediction.userImpact > 0 ? '+' : ''}{prediction.userImpact}
                </span>
              </div>
            </div>

            {prediction.historicalContext && (
              <div className="historical-context">
                <Zap size={14} />
                <span>{prediction.historicalContext}</span>
              </div>
            )}
          </div>
        )}

        {/* Enhanced Algorithm Features */}
        {!isML && prediction.factors && (
          <div className="enhanced-factors">
            <h4>Prediction Factors:</h4>
            <div className="factors-grid">
              <div className="factor">
                <span>Historical Performance</span>
                <span>{prediction.factors.historicalPerformance}</span>
              </div>
              <div className="factor">
                <span>Economic Impact</span>
                <span>+{prediction.factors.economicFactor || 0}</span>
              </div>
              <div className="factor">
                <span>Host Advantage</span>
                <span>+{prediction.factors.hostAdvantage || 0}</span>
              </div>
            </div>
          </div>
        )}

        <div className="prediction-details">
          <div className="detail-item">
            <span>Country</span>
            <strong>{prediction.country}</strong>
          </div>
          <div className="detail-item">
            <span>Olympics</span>
            <strong>{prediction.olympicsLocation} 2028</strong>
          </div>
          {prediction.note && (
            <div className="detail-item note">
              <span>Note</span>
              <span>{prediction.note}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;