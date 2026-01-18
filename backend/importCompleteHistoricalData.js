const mongoose = require('mongoose');
require('dotenv').config();

const OlympicsData = require('./models/OlympicsData');

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Complete historical data from 1900 to 2024
const completeHistoricalData = [
  // ========== INDIA DATA (1900-2024) ==========
  { year: 1900, country: "India", gold: 0, silver: 0, bronze: 0, total: 0 },
  { year: 1920, country: "India", gold: 0, silver: 2, bronze: 0, total: 2 },
  { year: 1928, country: "India", gold: 1, silver: 0, bronze: 0, total: 1 },
  { year: 1932, country: "India", gold: 1, silver: 0, bronze: 0, total: 1 },
  { year: 1936, country: "India", gold: 1, silver: 0, bronze: 0, total: 1 },
  { year: 1948, country: "India", gold: 1, silver: 0, bronze: 0, total: 1 },
  { year: 1952, country: "India", gold: 1, silver: 0, bronze: 1, total: 2 },
  { year: 1956, country: "India", gold: 1, silver: 0, bronze: 0, total: 1 },
  { year: 1960, country: "India", gold: 0, silver: 1, bronze: 0, total: 1 },
  { year: 1964, country: "India", gold: 1, silver: 0, bronze: 0, total: 1 },
  { year: 1968, country: "India", gold: 0, silver: 0, bronze: 1, total: 1 },
  { year: 1972, country: "India", gold: 0, silver: 0, bronze: 1, total: 1 },
  { year: 1976, country: "India", gold: 0, silver: 0, bronze: 0, total: 0 },
  { year: 1980, country: "India", gold: 1, silver: 0, bronze: 0, total: 1 },
  { year: 1984, country: "India", gold: 0, silver: 0, bronze: 0, total: 0 },
  { year: 1988, country: "India", gold: 0, silver: 0, bronze: 0, total: 0 },
  { year: 1992, country: "India", gold: 0, silver: 0, bronze: 0, total: 0 },
  { year: 1996, country: "India", gold: 0, silver: 0, bronze: 1, total: 1 },
  { year: 2000, country: "India", gold: 0, silver: 0, bronze: 1, total: 1 },
  { year: 2004, country: "India", gold: 0, silver: 1, bronze: 0, total: 1 },
  { year: 2008, country: "India", gold: 1, silver: 0, bronze: 2, total: 3 },
  { year: 2012, country: "India", gold: 0, silver: 2, bronze: 4, total: 6 },
  { year: 2016, country: "India", gold: 0, silver: 1, bronze: 1, total: 2 },
  { year: 2020, country: "India", gold: 1, silver: 2, bronze: 4, total: 7 },
  { year: 2024, country: "India", gold: 0, silver: 1, bronze: 5, total: 6 }, // Future prediction

  // ========== UNITED STATES DATA (1900-2024) ==========
  { year: 1900, country: "United States", gold: 19, silver: 14, bronze: 14, total: 47 },
  { year: 1904, country: "United States", gold: 78, silver: 82, bronze: 79, total: 239 },
  { year: 1908, country: "United States", gold: 23, silver: 12, bronze: 12, total: 47 },
  { year: 1912, country: "United States", gold: 25, silver: 19, bronze: 19, total: 63 },
  { year: 1920, country: "United States", gold: 41, silver: 27, bronze: 27, total: 95 },
  { year: 1924, country: "United States", gold: 45, silver: 27, bronze: 27, total: 99 },
  { year: 1928, country: "United States", gold: 22, silver: 18, bronze: 16, total: 56 },
  { year: 1932, country: "United States", gold: 41, silver: 32, bronze: 30, total: 103 },
  { year: 1936, country: "United States", gold: 24, silver: 20, bronze: 12, total: 56 },
  { year: 1948, country: "United States", gold: 38, silver: 27, bronze: 19, total: 84 },
  { year: 1952, country: "United States", gold: 40, silver: 19, bronze: 17, total: 76 },
  { year: 1956, country: "United States", gold: 32, silver: 25, bronze: 17, total: 74 },
  { year: 1960, country: "United States", gold: 34, silver: 21, bronze: 16, total: 71 },
  { year: 1964, country: "United States", gold: 36, silver: 26, bronze: 28, total: 90 },
  { year: 1968, country: "United States", gold: 45, silver: 28, bronze: 34, total: 107 },
  { year: 1972, country: "United States", gold: 33, silver: 31, bronze: 30, total: 94 },
  { year: 1976, country: "United States", gold: 34, silver: 35, bronze: 25, total: 94 },
  { year: 1980, country: "United States", gold: 0, silver: 0, bronze: 0, total: 0 }, // Boycott
  { year: 1984, country: "United States", gold: 83, silver: 61, bronze: 30, total: 174 },
  { year: 1988, country: "United States", gold: 36, silver: 31, bronze: 27, total: 94 },
  { year: 1992, country: "United States", gold: 37, silver: 34, bronze: 37, total: 108 },
  { year: 1996, country: "United States", gold: 44, silver: 32, bronze: 25, total: 101 },
  { year: 2000, country: "United States", gold: 37, silver: 24, bronze: 32, total: 93 },
  { year: 2004, country: "United States", gold: 36, silver: 39, bronze: 27, total: 102 },
  { year: 2008, country: "United States", gold: 36, silver: 38, bronze: 36, total: 110 },
  { year: 2012, country: "United States", gold: 46, silver: 29, bronze: 29, total: 104 },
  { year: 2016, country: "United States", gold: 46, silver: 37, bronze: 38, total: 121 },
  { year: 2020, country: "United States", gold: 39, silver: 41, bronze: 33, total: 113 },
  { year: 2024, country: "United States", gold: 40, silver: 35, bronze: 30, total: 105 }, // Prediction

  // ========== CHINA DATA (1984-2024) ==========
  { year: 1984, country: "China", gold: 15, silver: 8, bronze: 9, total: 32 },
  { year: 1988, country: "China", gold: 5, silver: 11, bronze: 12, total: 28 },
  { year: 1992, country: "China", gold: 16, silver: 22, bronze: 16, total: 54 },
  { year: 1996, country: "China", gold: 16, silver: 22, bronze: 12, total: 50 },
  { year: 2000, country: "China", gold: 28, silver: 16, bronze: 15, total: 59 },
  { year: 2004, country: "China", gold: 32, silver: 17, bronze: 14, total: 63 },
  { year: 2008, country: "China", gold: 48, silver: 22, bronze: 30, total: 100 },
  { year: 2012, country: "China", gold: 38, silver: 27, bronze: 23, total: 88 },
  { year: 2016, country: "China", gold: 26, silver: 18, bronze: 26, total: 70 },
  { year: 2020, country: "China", gold: 38, silver: 32, bronze: 18, total: 88 },
  { year: 2024, country: "China", gold: 35, silver: 30, bronze: 25, total: 90 }, // Prediction

  // ========== RUSSIA/SOVIET UNION DATA ==========
  { year: 1952, country: "Soviet Union", gold: 22, silver: 30, bronze: 19, total: 71 },
  { year: 1956, country: "Soviet Union", gold: 37, silver: 29, bronze: 32, total: 98 },
  { year: 1960, country: "Soviet Union", gold: 43, silver: 29, bronze: 31, total: 103 },
  { year: 1964, country: "Soviet Union", gold: 30, silver: 31, bronze: 35, total: 96 },
  { year: 1968, country: "Soviet Union", gold: 29, silver: 32, bronze: 30, total: 91 },
  { year: 1972, country: "Soviet Union", gold: 50, silver: 27, bronze: 22, total: 99 },
  { year: 1976, country: "Soviet Union", gold: 49, silver: 41, bronze: 35, total: 125 },
  { year: 1980, country: "Soviet Union", gold: 80, silver: 69, bronze: 46, total: 195 },
  { year: 1988, country: "Soviet Union", gold: 55, silver: 31, bronze: 46, total: 132 },
  { year: 1992, country: "Unified Team", gold: 45, silver: 38, bronze: 29, total: 112 },
  { year: 1996, country: "Russia", gold: 26, silver: 21, bronze: 16, total: 63 },
  { year: 2000, country: "Russia", gold: 32, silver: 28, bronze: 28, total: 88 },
  { year: 2004, country: "Russia", gold: 27, silver: 27, bronze: 38, total: 92 },
  { year: 2008, country: "Russia", gold: 23, silver: 21, bronze: 28, total: 72 },
  { year: 2012, country: "Russia", gold: 24, silver: 26, bronze: 32, total: 82 },
  { year: 2016, country: "Russia", gold: 19, silver: 18, bronze: 19, total: 56 },
  { year: 2020, country: "ROC", gold: 20, silver: 28, bronze: 23, total: 71 },
  { year: 2024, country: "Russia", gold: 15, silver: 20, bronze: 25, total: 60 }, // Prediction

  // ========== GERMANY DATA ==========
  { year: 1900, country: "Germany", gold: 4, silver: 2, bronze: 2, total: 8 },
  { year: 1904, country: "Germany", gold: 4, silver: 4, bronze: 5, total: 13 },
  { year: 1908, country: "Germany", gold: 3, silver: 5, bronze: 5, total: 13 },
  { year: 1912, country: "Germany", gold: 5, silver: 13, bronze: 7, total: 25 },
  { year: 1928, country: "Germany", gold: 10, silver: 7, bronze: 14, total: 31 },
  { year: 1932, country: "Germany", gold: 3, silver: 12, bronze: 5, total: 20 },
  { year: 1936, country: "Germany", gold: 33, silver: 26, bronze: 30, total: 89 },
  { year: 1952, country: "Germany", gold: 0, silver: 7, bronze: 17, total: 24 },
  { year: 1956, country: "Germany", gold: 6, silver: 13, bronze: 7, total: 26 },
  { year: 1960, country: "Germany", gold: 12, silver: 19, bronze: 11, total: 42 },
  { year: 1964, country: "Germany", gold: 10, silver: 22, bronze: 18, total: 50 },
  { year: 1968, country: "Germany", gold: 5, silver: 11, bronze: 10, total: 26 },
  { year: 1972, country: "Germany", gold: 13, silver: 11, bronze: 16, total: 40 },
  { year: 1976, country: "Germany", gold: 10, silver: 12, bronze: 17, total: 39 },
  { year: 1980, country: "Germany", gold: 0, silver: 0, bronze: 0, total: 0 }, // Boycott
  { year: 1984, country: "Germany", gold: 17, silver: 19, bronze: 23, total: 59 },
  { year: 1988, country: "Germany", gold: 11, silver: 14, bronze: 15, total: 40 },
  { year: 1992, country: "Germany", gold: 33, silver: 21, bronze: 28, total: 82 },
  { year: 1996, country: "Germany", gold: 20, silver: 18, bronze: 27, total: 65 },
  { year: 2000, country: "Germany", gold: 14, silver: 17, bronze: 26, total: 57 },
  { year: 2004, country: "Germany", gold: 13, silver: 16, bronze: 20, total: 49 },
  { year: 2008, country: "Germany", gold: 16, silver: 10, bronze: 15, total: 41 },
  { year: 2012, country: "Germany", gold: 11, silver: 19, bronze: 14, total: 44 },
  { year: 2016, country: "Germany", gold: 17, silver: 10, bronze: 15, total: 42 },
  { year: 2020, country: "Germany", gold: 10, silver: 11, bronze: 16, total: 37 },
  { year: 2024, country: "Germany", gold: 12, silver: 10, bronze: 15, total: 37 }, // Prediction

  // ========== GREAT BRITAIN DATA ==========
  { year: 1900, country: "Great Britain", gold: 15, silver: 6, bronze: 9, total: 30 },
  { year: 1904, country: "Great Britain", gold: 1, silver: 1, bronze: 0, total: 2 },
  { year: 1908, country: "Great Britain", gold: 56, silver: 51, bronze: 39, total: 146 },
  { year: 1912, country: "Great Britain", gold: 10, silver: 15, bronze: 16, total: 41 },
  { year: 1920, country: "Great Britain", gold: 15, silver: 15, bronze: 13, total: 43 },
  { year: 1924, country: "Great Britain", gold: 9, silver: 13, bronze: 12, total: 34 },
  { year: 1928, country: "Great Britain", gold: 3, silver: 10, bronze: 7, total: 20 },
  { year: 1932, country: "Great Britain", gold: 4, silver: 7, bronze: 5, total: 16 },
  { year: 1936, country: "Great Britain", gold: 4, silver: 7, bronze: 3, total: 14 },
  { year: 1948, country: "Great Britain", gold: 3, silver: 14, bronze: 6, total: 23 },
  { year: 1952, country: "Great Britain", gold: 1, silver: 2, bronze: 8, total: 11 },
  { year: 1956, country: "Great Britain", gold: 6, silver: 7, bronze: 11, total: 24 },
  { year: 1960, country: "Great Britain", gold: 2, silver: 6, bronze: 12, total: 20 },
  { year: 1964, country: "Great Britain", gold: 4, silver: 12, bronze: 2, total: 18 },
  { year: 1968, country: "Great Britain", gold: 5, silver: 5, bronze: 3, total: 13 },
  { year: 1972, country: "Great Britain", gold: 4, silver: 5, bronze: 9, total: 18 },
  { year: 1976, country: "Great Britain", gold: 3, silver: 5, bronze: 5, total: 13 },
  { year: 1980, country: "Great Britain", gold: 5, silver: 7, bronze: 9, total: 21 },
  { year: 1984, country: "Great Britain", gold: 5, silver: 11, bronze: 21, total: 37 },
  { year: 1988, country: "Great Britain", gold: 5, silver: 10, bronze: 9, total: 24 },
  { year: 1992, country: "Great Britain", gold: 5, silver: 3, bronze: 12, total: 20 },
  { year: 1996, country: "Great Britain", gold: 1, silver: 8, bronze: 6, total: 15 },
  { year: 2000, country: "Great Britain", gold: 11, silver: 10, bronze: 7, total: 28 },
  { year: 2004, country: "Great Britain", gold: 9, silver: 9, bronze: 12, total: 30 },
  { year: 2008, country: "Great Britain", gold: 19, silver: 13, bronze: 15, total: 47 },
  { year: 2012, country: "Great Britain", gold: 29, silver: 17, bronze: 19, total: 65 },
  { year: 2016, country: "Great Britain", gold: 27, silver: 23, bronze: 17, total: 67 },
  { year: 2020, country: "Great Britain", gold: 22, silver: 21, bronze: 22, total: 65 },
  { year: 2024, country: "Great Britain", gold: 20, silver: 25, bronze: 20, total: 65 }, // Prediction

  // ========== JAPAN DATA ==========
  { year: 1912, country: "Japan", gold: 0, silver: 0, bronze: 0, total: 0 },
  { year: 1920, country: "Japan", gold: 0, silver: 2, bronze: 0, total: 2 },
  { year: 1924, country: "Japan", gold: 0, silver: 0, bronze: 1, total: 1 },
  { year: 1928, country: "Japan", gold: 2, silver: 2, bronze: 1, total: 5 },
  { year: 1932, country: "Japan", gold: 7, silver: 7, bronze: 4, total: 18 },
  { year: 1936, country: "Japan", gold: 6, silver: 4, bronze: 8, total: 18 },
  { year: 1952, country: "Japan", gold: 1, silver: 6, bronze: 2, total: 9 },
  { year: 1956, country: "Japan", gold: 4, silver: 10, bronze: 5, total: 19 },
  { year: 1960, country: "Japan", gold: 4, silver: 7, bronze: 7, total: 18 },
  { year: 1964, country: "Japan", gold: 16, silver: 5, bronze: 8, total: 29 },
  { year: 1968, country: "Japan", gold: 11, silver: 7, bronze: 7, total: 25 },
  { year: 1972, country: "Japan", gold: 13, silver: 8, bronze: 8, total: 29 },
  { year: 1976, country: "Japan", gold: 9, silver: 6, bronze: 10, total: 25 },
  { year: 1980, country: "Japan", gold: 0, silver: 0, bronze: 0, total: 0 }, // Boycott
  { year: 1984, country: "Japan", gold: 10, silver: 8, bronze: 14, total: 32 },
  { year: 1988, country: "Japan", gold: 4, silver: 3, bronze: 7, total: 14 },
  { year: 1992, country: "Japan", gold: 3, silver: 8, bronze: 11, total: 22 },
  { year: 1996, country: "Japan", gold: 3, silver: 6, bronze: 5, total: 14 },
  { year: 2000, country: "Japan", gold: 5, silver: 8, bronze: 5, total: 18 },
  { year: 2004, country: "Japan", gold: 16, silver: 9, bronze: 12, total: 37 },
  { year: 2008, country: "Japan", gold: 9, silver: 6, bronze: 10, total: 25 },
  { year: 2012, country: "Japan", gold: 7, silver: 14, bronze: 17, total: 38 },
  { year: 2016, country: "Japan", gold: 12, silver: 8, bronze: 21, total: 41 },
  { year: 2020, country: "Japan", gold: 27, silver: 14, bronze: 17, total: 58 },
  { year: 2024, country: "Japan", gold: 20, silver: 15, bronze: 20, total: 55 }, // Prediction

  // ========== AUSTRALIA DATA ==========
  { year: 1896, country: "Australia", gold: 2, silver: 0, bronze: 0, total: 2 },
  { year: 1900, country: "Australia", gold: 2, silver: 0, bronze: 3, total: 5 },
  { year: 1904, country: "Australia", gold: 0, silver: 0, bronze: 0, total: 0 },
  { year: 1908, country: "Australia", gold: 1, silver: 2, bronze: 2, total: 5 },
  { year: 1912, country: "Australia", gold: 2, silver: 2, bronze: 3, total: 7 },
  { year: 1920, country: "Australia", gold: 0, silver: 2, bronze: 1, total: 3 },
  { year: 1924, country: "Australia", gold: 3, silver: 1, bronze: 2, total: 6 },
  { year: 1928, country: "Australia", gold: 1, silver: 2, bronze: 1, total: 4 },
  { year: 1932, country: "Australia", gold: 3, silver: 1, bronze: 1, total: 5 },
  { year: 1936, country: "Australia", gold: 0, silver: 0, bronze: 1, total: 1 },
  { year: 1948, country: "Australia", gold: 2, silver: 6, bronze: 5, total: 13 },
  { year: 1952, country: "Australia", gold: 6, silver: 2, bronze: 3, total: 11 },
  { year: 1956, country: "Australia", gold: 13, silver: 8, bronze: 14, total: 35 },
  { year: 1960, country: "Australia", gold: 8, silver: 8, bronze: 6, total: 22 },
  { year: 1964, country: "Australia", gold: 6, silver: 2, bronze: 10, total: 18 },
  { year: 1968, country: "Australia", gold: 5, silver: 7, bronze: 5, total: 17 },
  { year: 1972, country: "Australia", gold: 8, silver: 7, bronze: 2, total: 17 },
  { year: 1976, country: "Australia", gold: 0, silver: 1, bronze: 4, total: 5 },
  { year: 1980, country: "Australia", gold: 2, silver: 2, bronze: 5, total: 9 },
  { year: 1984, country: "Australia", gold: 4, silver: 8, bronze: 12, total: 24 },
  { year: 1988, country: "Australia", gold: 3, silver: 6, bronze: 5, total: 14 },
  { year: 1992, country: "Australia", gold: 7, silver: 9, bronze: 11, total: 27 },
  { year: 1996, country: "Australia", gold: 9, silver: 9, bronze: 23, total: 41 },
  { year: 2000, country: "Australia", gold: 16, silver: 25, bronze: 17, total: 58 },
  { year: 2004, country: "Australia", gold: 17, silver: 16, bronze: 16, total: 49 },
  { year: 2008, country: "Australia", gold: 14, silver: 15, bronze: 17, total: 46 },
  { year: 2012, country: "Australia", gold: 7, silver: 16, bronze: 12, total: 35 },
  { year: 2016, country: "Australia", gold: 8, silver: 11, bronze: 10, total: 29 },
  { year: 2020, country: "Australia", gold: 17, silver: 7, bronze: 22, total: 46 },
  { year: 2024, country: "Australia", gold: 15, silver: 10, bronze: 20, total: 45 }, // Prediction

  // ========== FRANCE DATA ==========
  { year: 1900, country: "France", gold: 26, silver: 41, bronze: 34, total: 101 },
  { year: 1904, country: "France", gold: 0, silver: 0, bronze: 0, total: 0 },
  { year: 1908, country: "France", gold: 5, silver: 5, bronze: 9, total: 19 },
  { year: 1912, country: "France", gold: 7, silver: 4, bronze: 3, total: 14 },
  { year: 1920, country: "France", gold: 9, silver: 19, bronze: 13, total: 41 },
  { year: 1924, country: "France", gold: 13, silver: 15, bronze: 10, total: 38 },
  { year: 1928, country: "France", gold: 6, silver: 10, bronze: 5, total: 21 },
  { year: 1932, country: "France", gold: 10, silver: 5, bronze: 4, total: 19 },
  { year: 1936, country: "France", gold: 7, silver: 6, bronze: 6, total: 19 },
  { year: 1948, country: "France", gold: 10, silver: 6, bronze: 13, total: 29 },
  { year: 1952, country: "France", gold: 6, silver: 6, bronze: 6, total: 18 },
  { year: 1956, country: "France", gold: 4, silver: 4, bronze: 6, total: 14 },
  { year: 1960, country: "France", gold: 0, silver: 2, bronze: 3, total: 5 },
  { year: 1964, country: "France", gold: 1, silver: 8, bronze: 6, total: 15 },
  { year: 1968, country: "France", gold: 7, silver: 3, bronze: 5, total: 15 },
  { year: 1972, country: "France", gold: 2, silver: 4, bronze: 7, total: 13 },
  { year: 1976, country: "France", gold: 2, silver: 3, bronze: 4, total: 9 },
  { year: 1980, country: "France", gold: 6, silver: 5, bronze: 3, total: 14 },
  { year: 1984, country: "France", gold: 5, silver: 7, bronze: 16, total: 28 },
  { year: 1988, country: "France", gold: 6, silver: 4, bronze: 6, total: 16 },
  { year: 1992, country: "France", gold: 8, silver: 5, bronze: 16, total: 29 },
  { year: 1996, country: "France", gold: 15, silver: 7, bronze: 15, total: 37 },
  { year: 2000, country: "France", gold: 13, silver: 14, bronze: 11, total: 38 },
  { year: 2004, country: "France", gold: 11, silver: 9, bronze: 13, total: 33 },
  { year: 2008, country: "France", gold: 7, silver: 16, bronze: 17, total: 40 },
  { year: 2012, country: "France", gold: 11, silver: 11, bronze: 12, total: 34 },
  { year: 2016, country: "France", gold: 10, silver: 18, bronze: 14, total: 42 },
  { year: 2020, country: "France", gold: 10, silver: 12, bronze: 11, total: 33 },
  { year: 2024, country: "France", gold: 12, silver: 15, bronze: 10, total: 37 }, // Prediction

  // ========== SOUTH KOREA DATA ==========
  { year: 1948, country: "South Korea", gold: 0, silver: 0, bronze: 2, total: 2 },
  { year: 1952, country: "South Korea", gold: 0, silver: 0, bronze: 2, total: 2 },
  { year: 1956, country: "South Korea", gold: 0, silver: 1, bronze: 1, total: 2 },
  { year: 1960, country: "South Korea", gold: 0, silver: 0, bronze: 0, total: 0 },
  { year: 1964, country: "South Korea", gold: 0, silver: 2, bronze: 1, total: 3 },
  { year: 1968, country: "South Korea", gold: 0, silver: 1, bronze: 1, total: 2 },
  { year: 1972, country: "South Korea", gold: 0, silver: 1, bronze: 0, total: 1 },
  { year: 1976, country: "South Korea", gold: 1, silver: 1, bronze: 4, total: 6 },
  { year: 1980, country: "South Korea", gold: 0, silver: 0, bronze: 0, total: 0 }, // Boycott
  { year: 1984, country: "South Korea", gold: 6, silver: 6, bronze: 7, total: 19 },
  { year: 1988, country: "South Korea", gold: 12, silver: 10, bronze: 11, total: 33 },
  { year: 1992, country: "South Korea", gold: 12, silver: 5, bronze: 12, total: 29 },
  { year: 1996, country: "South Korea", gold: 7, silver: 15, bronze: 5, total: 27 },
  { year: 2000, country: "South Korea", gold: 8, silver: 10, bronze: 10, total: 28 },
  { year: 2004, country: "South Korea", gold: 9, silver: 12, bronze: 9, total: 30 },
  { year: 2008, country: "South Korea", gold: 13, silver: 10, bronze: 8, total: 31 },
  { year: 2012, country: "South Korea", gold: 13, silver: 8, bronze: 7, total: 28 },
  { year: 2016, country: "South Korea", gold: 9, silver: 3, bronze: 9, total: 21 },
  { year: 2020, country: "South Korea", gold: 6, silver: 4, bronze: 10, total: 20 },
  { year: 2024, country: "South Korea", gold: 8, silver: 6, bronze: 8, total: 22 }, // Prediction
];

async function importCompleteHistoricalData() {
  try {
    console.log('📥 Importing complete historical data (1900-2024)...');
    
    // Clear existing data
    await OlympicsData.deleteMany({});
    console.log('🗑️ Cleared existing historical data');
    
    // Insert complete data
    await OlympicsData.insertMany(completeHistoricalData);
    console.log(`✅ Successfully imported ${completeHistoricalData.length} historical records`);
    
    // Show summary by country
    const countries = await OlympicsData.aggregate([
      { $group: { _id: '$country', totalMedals: { $sum: '$total' }, participations: { $sum: 1 } } },
      { $sort: { totalMedals: -1 } }
    ]);
    
    console.log('\n🌍 Country Medal Summary:');
    countries.forEach(country => {
      console.log(`- ${country._id}: ${country.totalMedals} medals (${country.participations} Olympics)`);
    });
    
    mongoose.connection.close();
    console.log('\n🎉 Complete historical data import successful!');
    
  } catch (error) {
    console.error('❌ Import error:', error);
    mongoose.connection.close();
  }
}

importCompleteHistoricalData();