import React from 'react';
import { Calendar, Database, TrendingUp } from 'lucide-react';

const HistoricalAnalysis = ({ 
  startYear, 
  setStartYear, 
  endYear, 
  setEndYear, 
  analysisType, 
  setAnalysisType, 
  onAnalyze, 
  isLoading 
}) => {
  const years = [];
  for (let year = 1900; year <= 2024; year += 4) {
    years.push(year);
  }

  return (
    <div className="historical-analysis">
      <h2><Database size={24} /> Historical Data Analysis (1900-2024)</h2>
      
      <div className="analysis-controls">
        <div className="control-group">
          <label>Start Year:</label>
          <select 
            value={startYear}
            onChange={(e) => setStartYear(parseInt(e.target.value))}
            disabled={isLoading}
          >
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label>End Year:</label>
          <select 
            value={endYear}
            onChange={(e) => setEndYear(parseInt(e.target.value))}
            disabled={isLoading}
          >
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label>Analysis Type:</label>
          <select 
            value={analysisType} 
            onChange={(e) => setAnalysisType(e.target.value)}
            disabled={isLoading}
          >
            <option value="by_year">By Year</option>
            <option value="by_medal">By Medal Type</option>
            <option value="by_decade">By Decade</option>
          </select>
        </div>

        <button 
          onClick={onAnalyze}
          disabled={isLoading}
          className="analyze-btn"
        >
          {isLoading ? (
            <>⏳ Analyzing...</>
          ) : (
            <>📊 Analyze Historical Data</>
          )}
        </button>
      </div>

      <div className="analysis-info">
        <p>
          <TrendingUp size={16} /> 
          Analyze Olympic medal data from 1900 to 2024. 
          Compare performance across different eras and medal types.
        </p>
      </div>
    </div>
  );
};

export default HistoricalAnalysis;