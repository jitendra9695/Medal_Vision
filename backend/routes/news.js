const express = require('express');
const router = express.Router();
const axios = require('axios');
const xml2js = require('xml2js');

// RSS Feeds for Olympics news
const RSS_FEEDS = [
  'https://www.espn.com/espn/rss/oly/news',
  'https://stillmed.olympics.com/media/Feed/rss/en_news.xml',
  'https://olympics.com/rss/news.xml',
  'https://www.insidethegames.biz/rss2'
];

// Cache for news
let newsCache = {
  data: [],
  timestamp: 0
};

// Parse RSS feed
async function parseRSSFeed(feedUrl) {
  try {
    const response = await axios.get(feedUrl, { timeout: 5000 });
    const parser = new xml2js.Parser();
    const result = await parser.parseStringPromise(response.data);
    
    if (result.rss && result.rss.channel && result.rss.channel[0].item) {
      return result.rss.channel[0].item.map(item => ({
        title: item.title ? item.title[0] : 'No title',
        description: item.description ? item.description[0] : '',
        link: item.link ? item.link[0] : '#',
        pubDate: item.pubDate ? item.pubDate[0] : new Date().toISOString(),
        source: feedUrl.includes('espn') ? 'ESPN' : 
                feedUrl.includes('olympics') ? 'Olympics.com' : 
                feedUrl.includes('insidethegames') ? 'Inside the Games' : 'Olympic News'
      }));
    }
  } catch (error) {
    console.log(`Failed to parse RSS feed: ${feedUrl}`);
  }
  return [];
}

// Get Olympics news
router.get('/olympics-news', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    // Check cache (5 minutes)
    if (newsCache.data.length > 0 && (Date.now() - newsCache.timestamp) < 300000) {
      return res.json({
        success: true,
        source: 'cache',
        data: newsCache.data.slice(0, limit),
        cached: true
      });
    }

    let allNews = [];
    
    // Try each RSS feed
    for (const feedUrl of RSS_FEEDS) {
      try {
        const news = await parseRSSFeed(feedUrl);
        if (news.length > 0) {
          allNews = [...allNews, ...news];
          if (allNews.length >= 15) break; // Enough news
        }
      } catch (error) {
        console.log(`Error with feed ${feedUrl}:`, error.message);
      }
    }

    // If no RSS news, use fallback
    if (allNews.length === 0) {
      allNews = getFallbackNews();
    }

    // Filter for Olympics-related news
    allNews = allNews.filter(item => 
      item.title.toLowerCase().includes('olympic') ||
      item.title.toLowerCase().includes('olympics') ||
      item.description.toLowerCase().includes('olympic') ||
      item.title.toLowerCase().includes('paris 2024') ||
      item.title.toLowerCase().includes('la 2028')
    );

    // Remove duplicates
    allNews = allNews.filter((item, index, self) =>
      index === self.findIndex(t => t.title === item.title)
    );

    // Update cache
    newsCache = {
      data: allNews,
      timestamp: Date.now()
    };

    res.json({
      success: true,
      source: 'rss',
      data: allNews.slice(0, limit),
      total: allNews.length,
      cached: false
    });

  } catch (error) {
    console.error('News fetch error:', error);
    res.json({
      success: true,
      source: 'fallback',
      data: getFallbackNews().slice(0, req.query.limit || 10),
      error: 'Using fallback data'
    });
  }
});

// Fallback news data
function getFallbackNews() {
  const fallbackNews = [
    {
      title: "Paris 2024 Olympics: Final Preparations Underway",
      description: "Organizers confirm all venues are ready for the summer games with enhanced security measures.",
      link: "https://olympics.com/en/news/paris-2024-preparations",
      pubDate: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      source: "Olympics.com"
    },
    {
      title: "India's Medal Hopes for Paris 2024",
      description: "Indian athletes train intensively for the upcoming Olympic games with high expectations.",
      link: "https://timesofindia.indiatimes.com/sports/olympics",
      pubDate: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      source: "Times of India"
    },
    {
      title: "USA Announces Largest Ever Olympic Team",
      description: "Team USA to send record number of athletes to Paris 2024 Olympics.",
      link: "https://www.espn.com/olympics",
      pubDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      source: "ESPN"
    },
    {
      title: "New Sports Confirmed for LA 2028 Olympics",
      description: "Cricket, flag football, and lacrosse to make Olympic debut in Los Angeles.",
      link: "https://www.insidethegames.biz",
      pubDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      source: "Inside the Games"
    },
    {
      title: "Olympic Swimming Trials Break Records",
      description: "Multiple world records broken during Olympic qualification events worldwide.",
      link: "https://www.swimmingworldmagazine.com",
      pubDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      source: "Swimming World"
    },
    {
      title: "Sustainable Olympics: Paris 2024 Green Initiatives",
      description: "Paris aims to host the most sustainable Olympic Games in history.",
      link: "https://olympics.com/en/news/sustainability",
      pubDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      source: "Olympics.com"
    }
  ];
  
  // Shuffle and return
  return fallbackNews.sort(() => Math.random() - 0.5);
}

module.exports = router;