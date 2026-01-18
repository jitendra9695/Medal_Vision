import React from 'react';
import { Download, TrendingUp, Award } from 'lucide-react';

const DataTable = ({ data, onExport, summary }) => {
  if (!data || data.length === 0) {
    return (
      <div className="no-data">
        <Award size={48} />
        <p>No historical data available</p>
        <p>Select a country and year range to view data</p>
      </div>
    );
  }

  const totalMedals = {
    gold: data.reduce((sum, row) => sum + row.gold, 0),
    silver: data.reduce((sum, row) => sum + row.silver, 0),
    bronze: data.reduce((sum, row) => sum + row.bronze, 0),
    total: data.reduce((sum, row) => sum + row.total, 0)
  };

  // Calculate additional statistics
  const statistics = {
    averageMedals: (totalMedals.total / data.length).toFixed(1),
    bestYear: data.reduce((best, current) => current.total > best.total ? current : best),
    participationRate: ((data.length / Math.ceil((2024 - data[0]?.year) / 4)) * 100).toFixed(1)
  };

  return (
    <div className="data-table-container">
      <div className="table-header">
        <div className="table-title">
          <h3>📅 Historical Medal Data</h3>
          {summary && (
            <div className="data-summary">
              <span className="summary-item">
                <strong>Period:</strong> {data[0]?.year} - {data[data.length - 1]?.year}
              </span>
              <span className="summary-item">
                <strong>Olympics:</strong> {data.length}
              </span>
              <span className="summary-item">
                <strong>Average:</strong> {statistics.averageMedals} medals
              </span>
            </div>
          )}
        </div>
        <button onClick={onExport} className="export-btn">
          <Download size={16} /> Export CSV
        </button>
      </div>

      {/* Statistics Overview */}
      <div className="statistics-overview">
        <div className="stat-card">
          <div className="stat-value">{totalMedals.total}</div>
          <div className="stat-label">Total Medals</div>
        </div>
        <div className="stat-card">
          <div className="stat-value gold">{totalMedals.gold}</div>
          <div className="stat-label">Gold Medals</div>
        </div>
        <div className="stat-card">
          <div className="stat-value silver">{totalMedals.silver}</div>
          <div className="stat-label">Silver Medals</div>
        </div>
        <div className="stat-card">
          <div className="stat-value bronze">{totalMedals.bronze}</div>
          <div className="stat-label">Bronze Medals</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{statistics.bestYear.year}</div>
          <div className="stat-label">Best Year ({statistics.bestYear.total} medals)</div>
        </div>
      </div>
      
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Year</th>
              <th>Host City</th>
              <th>🥇 Gold</th>
              <th>🥈 Silver</th>
              <th>🥉 Bronze</th>
              <th>🏆 Total</th>
              <th>Trend</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => {
              const prevTotal = index > 0 ? data[index - 1].total : 0;
              const trend = row.total > prevTotal ? '📈' : row.total < prevTotal ? '📉' : '➡️';
              
              return (
                <tr key={index} className={row.total === statistics.bestYear.total ? 'best-year' : ''}>
                  <td className="year-cell">{row.year}</td>
                  <td className="city-cell">{getHostCity(row.year)}</td>
                  <td className="gold-cell">{row.gold}</td>
                  <td className="silver-cell">{row.silver}</td>
                  <td className="bronze-cell">{row.bronze}</td>
                  <td className="total-cell"><strong>{row.total}</strong></td>
                  <td className="trend-cell">{index > 0 ? trend : ''}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="total-row">
              <td colSpan="2"><strong>All Time Total</strong></td>
              <td><strong className="gold">{totalMedals.gold}</strong></td>
              <td><strong className="silver">{totalMedals.silver}</strong></td>
              <td><strong className="bronze">{totalMedals.bronze}</strong></td>
              <td><strong>{totalMedals.total}</strong></td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

// Helper function to get host city by year
const getHostCity = (year) => {
  const hostCities = {
    2024: 'Paris',
    2020: 'Tokyo',
    2016: 'Rio de Janeiro',
    2012: 'London',
    2008: 'Beijing',
    2004: 'Athens',
    2000: 'Sydney',
    1996: 'Atlanta',
    1992: 'Barcelona',
    1988: 'Seoul',
    1984: 'Los Angeles',
    1980: 'Moscow',
    1976: 'Montreal',
    1972: 'Munich',
    1968: 'Mexico City',
    1964: 'Tokyo',
    1960: 'Rome',
    1956: 'Melbourne',
    1952: 'Helsinki',
    1948: 'London',
    1936: 'Berlin',
    1932: 'Los Angeles',
    1928: 'Amsterdam',
    1924: 'Paris',
    1920: 'Antwerp',
    1912: 'Stockholm',
    1908: 'London',
    1904: 'St. Louis',
    1900: 'Paris'
  };
  return hostCities[year] || 'Various';
};

export default DataTable;