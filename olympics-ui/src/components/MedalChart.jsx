import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

const MedalChart = ({ data, analysisType = "by_year", country }) => {
  if (!data || data.length === 0) {
    return (
      <div className="chart-container">
        <div className="no-data">
          <p>📊 No data available for visualization</p>
          <p>Select a country and analyze data to see charts</p>
        </div>
      </div>
    );
  }

  // Prepare data based on analysis type
  const prepareChartData = () => {
    switch (analysisType) {
      case "by_year":
        return data.map(item => ({
          year: item.year,
          gold: item.gold,
          silver: item.silver,
          bronze: item.bronze,
          total: item.total,
          hostCity: getHostCity(item.year)
        }));

      case "by_medal":
        return [{
          category: 'Medals',
          gold: data.reduce((sum, item) => sum + item.gold, 0),
          silver: data.reduce((sum, item) => sum + item.silver, 0),
          bronze: data.reduce((sum, item) => sum + item.bronze, 0),
          total: data.reduce((sum, item) => sum + item.total, 0)
        }];

      case "by_decade":
        const decadeData = {};
        data.forEach(item => {
          const decade = Math.floor(item.year / 10) * 10;
          if (!decadeData[decade]) {
            decadeData[decade] = { decade: `${decade}s`, gold: 0, silver: 0, bronze: 0, total: 0 };
          }
          decadeData[decade].gold += item.gold;
          decadeData[decade].silver += item.silver;
          decadeData[decade].bronze += item.bronze;
          decadeData[decade].total += item.total;
        });
        return Object.values(decadeData).sort((a, b) => a.decade.localeCompare(b.decade));

      default:
        return data;
    }
  };

  const chartData = prepareChartData();

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">
            {analysisType === "by_year" ? `Year: ${label}` : 
             analysisType === "by_decade" ? `Decade: ${label}` : 'Total Medals'}
          </p>
          {analysisType === "by_year" && (
            <p className="tooltip-city">Host: {getHostCity(label)}</p>
          )}
          {payload.map((entry, index) => (
            <p key={index} className="tooltip-item" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (analysisType) {
      case "by_year":
        return (
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="year" 
                tick={{ fill: '#555' }}
                axisLine={{ stroke: '#ddd' }}
              />
              <YAxis 
                tick={{ fill: '#555' }}
                axisLine={{ stroke: '#ddd' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="gold" 
                stackId="1"
                stroke="#ffd700" 
                fill="#ffd700" 
                fillOpacity={0.6}
                name="Gold"
              />
              <Area 
                type="monotone" 
                dataKey="silver" 
                stackId="1"
                stroke="#c0c0c0" 
                fill="#c0c0c0" 
                fillOpacity={0.6}
                name="Silver"
              />
              <Area 
                type="monotone" 
                dataKey="bronze" 
                stackId="1"
                stroke="#cd7f32" 
                fill="#cd7f32" 
                fillOpacity={0.6}
                name="Bronze"
              />
            </AreaChart>
          </ResponsiveContainer>
        );

      case "by_medal":
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="category" tick={{ fill: '#555' }} />
              <YAxis tick={{ fill: '#555' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar 
                dataKey="gold" 
                fill="#ffd700" 
                name="Gold Medals"
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="silver" 
                fill="#c0c0c0" 
                name="Silver Medals"
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="bronze" 
                fill="#cd7f32" 
                name="Bronze Medals"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        );

      case "by_decade":
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="decade" tick={{ fill: '#555' }} />
              <YAxis tick={{ fill: '#555' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="total" 
                stroke="#8884d8" 
                strokeWidth={3}
                name="Total Medals"
                dot={{ fill: '#8884d8', strokeWidth: 2, r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="gold" 
                stroke="#ffd700" 
                strokeWidth={2}
                name="Gold Medals"
                dot={{ fill: '#ffd700', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="silver" 
                stroke="#c0c0c0" 
                strokeWidth={2}
                name="Silver Medals"
                dot={{ fill: '#c0c0c0', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="bronze" 
                stroke="#cd7f32" 
                strokeWidth={2}
                name="Bronze Medals"
                dot={{ fill: '#cd7f32', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  const getChartTitle = () => {
    const titles = {
      by_year: `📈 Medal Trends Over Time (${data[0]?.year} - ${data[data.length - 1]?.year})`,
      by_medal: `🥇 Total Medals by Type (${data.length} Olympics)`,
      by_decade: `📊 Performance by Decade`
    };
    return titles[analysisType] || 'Medal Analysis';
  };

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>{getChartTitle()}</h3>
        {country && <span className="country-badge">{country}</span>}
      </div>
      {renderChart()}
    </div>
  );
};

// Helper function to get host city
const getHostCity = (year) => {
  const hostCities = {
    2024: 'Paris', 2020: 'Tokyo', 2016: 'Rio', 2012: 'London',
    2008: 'Beijing', 2004: 'Athens', 2000: 'Sydney', 1996: 'Atlanta',
    1992: 'Barcelona', 1988: 'Seoul', 1984: 'Los Angeles', 1980: 'Moscow',
    1976: 'Montreal', 1972: 'Munich', 1968: 'Mexico City', 1964: 'Tokyo',
    1960: 'Rome', 1956: 'Melbourne', 1952: 'Helsinki', 1948: 'London',
    1936: 'Berlin', 1932: 'Los Angeles', 1928: 'Amsterdam', 1924: 'Paris',
    1920: 'Antwerp', 1912: 'Stockholm', 1908: 'London', 1904: 'St. Louis',
    1900: 'Paris'
  };
  return hostCities[year] || 'Various';
};

export default MedalChart;