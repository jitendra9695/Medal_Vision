import React, { useState, useEffect } from 'react';
import './LiveNews.css';

const LiveNews = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState('');

  const fetchNews = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/news/olympics-news?limit=6');
      const data = await response.json();
      
      if (data.success) {
        setNews(data.data);
        setLastUpdated(new Date().toLocaleTimeString());
      }
    } catch (error) {
      console.error('Failed to fetch news:', error);
      // Use static fallback news
      setNews(getStaticNews());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
    // Refresh every 10 minutes
    const interval = setInterval(fetchNews, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const getStaticNews = () => [
    {
      title: "Paris 2024 Olympics Countdown Begins",
      description: "Final preparations underway for the summer games",
      source: "Olympics.com",
      time: "Recently",
      link: "#"
    },
    {
      title: "Indian Athletes Train for Paris",
      description: "Olympic hopefuls intensify preparations",
      source: "Sports News",
      time: "Today",
      link: "#"
    },
    {
      title: "New Sports Added to 2028 LA Olympics",
      description: "Cricket and flag football to debut",
      source: "Olympic Committee",
      time: "2 days ago",
      link: "#"
    }
  ];

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  return (
    <div className="live-news-widget">
      <div className="news-header">
        <h3>📰 Live Olympics News</h3>
        <div className="news-controls">
          <button 
            onClick={fetchNews} 
            className="refresh-btn"
            disabled={loading}
          >
            {loading ? '⟳' : '↻'}
          </button>
          {lastUpdated && <span className="update-time">Updated: {lastUpdated}</span>}
        </div>
      </div>

      <div className="news-content">
        {loading ? (
          <div className="news-loading">
            <div className="loading-spinner"></div>
            <p>Loading latest news...</p>
          </div>
        ) : (
          <div className="news-list">
            {news.map((item, index) => (
              <div key={index} className="news-item">
                <div className="news-bullet">•</div>
                <div className="news-text">
                  <a 
                    href={item.link || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="news-title"
                  >
                    {item.title}
                  </a>
                  <div className="news-meta">
                    <span className="news-source">{item.source}</span>
                    <span className="news-time">
                      {item.time || formatTime(item.pubDate)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="news-footer">
        <p>News updates every 10 minutes</p>
        <button 
          className="more-news-btn"
          onClick={() => window.open('https://olympics.com/en/news', '_blank')}
        >
          More Olympic News →
        </button>
      </div>
    </div>
  );
};

export default LiveNews;