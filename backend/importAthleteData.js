const mongoose = require('mongoose');
require('dotenv').config();

const Athlete = require('./models/Athlete');

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const completeAthleteData = [
  // ========== HOCKEY PLAYERS ==========
  
  // INDIA HOCKEY (Men's Team - Historic Players)
  {
    name: "Dhyan Chand",
    country: "India",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 3, silver: 0, bronze: 0, total: 3 },
    participations: [
      { year: 1928, city: "Amsterdam", event: "Men's Hockey", medal: "Gold", result: "Gold Medal" },
      { year: 1932, city: "Los Angeles", event: "Men's Hockey", medal: "Gold", result: "Gold Medal" },
      { year: 1936, city: "Berlin", event: "Men's Hockey", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "Olympic Legend",
    worldRecords: 0,
    activeYears: "1926-1948",
    achievements: ["Hockey Wizard", "Scored over 400 goals", "Padma Bhushan"]
  },
  {
    name: "Balbir Singh Sr.",
    country: "India",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 3, silver: 0, bronze: 0, total: 3 },
    participations: [
      { year: 1948, city: "London", event: "Men's Hockey", medal: "Gold", result: "Gold Medal" },
      { year: 1952, city: "Helsinki", event: "Men's Hockey", medal: "Gold", result: "Gold Medal" },
      { year: 1956, city: "Melbourne", event: "Men's Hockey", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "5 goals in Olympic final",
    worldRecords: 0,
    activeYears: "1947-1958",
    achievements: ["Greatest Indian hockey player", "Padma Shri", "Olympic record holder"]
  },

  // INDIA HOCKEY (Modern Era - 2000-2024)
  {
    name: "Dhanraj Pillay",
    country: "India",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 0, total: 0 },
    participations: [
      { year: 1992, city: "Barcelona", event: "Men's Hockey", medal: null, result: "7th Place" },
      { year: 1996, city: "Atlanta", event: "Men's Hockey", medal: null, result: "8th Place" },
      { year: 2000, city: "Sydney", event: "Men's Hockey", medal: null, result: "7th Place" },
      { year: 2004, city: "Athens", event: "Men's Hockey", medal: null, result: "7th Place" }
    ],
    personalBest: "World Cup 1994 Gold",
    worldRecords: 0,
    activeYears: "1989-2004",
    achievements: ["Arjuna Award", "Padma Shri", "Most capped Indian player"]
  },
  {
    name: "Dilip Tirkey",
    country: "India",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 0, total: 0 },
    participations: [
      { year: 2000, city: "Sydney", event: "Men's Hockey", medal: null, result: "7th Place" },
      { year: 2004, city: "Athens", event: "Men's Hockey", medal: null, result: "7th Place" }
    ],
    personalBest: "Most capped Indian defender",
    worldRecords: 0,
    activeYears: "1995-2010",
    achievements: ["Arjuna Award", "Padma Shri", "Rajya Sabha MP"]
  },
  {
    name: "PR Sreejesh",
    country: "India",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2012, city: "London", event: "Men's Hockey", medal: null, result: "12th Place" },
      { year: 2016, city: "Rio", event: "Men's Hockey", medal: null, result: "8th Place" },
      { year: 2020, city: "Tokyo", event: "Men's Hockey", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "Olympic Bronze 2020",
    worldRecords: 0,
    activeYears: "2006-Present",
    achievements: ["Olympic Bronze Medalist", "Asian Games Gold", "Padma Shri"]
  },
  {
    name: "Manpreet Singh",
    country: "India",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2012, city: "London", event: "Men's Hockey", medal: null, result: "12th Place" },
      { year: 2016, city: "Rio", event: "Men's Hockey", medal: null, result: "8th Place" },
      { year: 2020, city: "Tokyo", event: "Men's Hockey", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "Olympic Bronze 2020",
    worldRecords: 0,
    activeYears: "2011-Present",
    achievements: ["Olympic Bronze Medalist", "Asian Champions Trophy", "Padma Shri"]
  },
  {
    name: "Harmanpreet Singh",
    country: "India",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2020, city: "Tokyo", event: "Men's Hockey", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "Olympic Bronze 2020",
    worldRecords: 0,
    activeYears: "2015-Present",
    achievements: ["Olympic Bronze Medalist", "FIH Player of the Year nominee"]
  },

  // INDIA WOMEN'S HOCKEY
  {
    name: "Rani Rampal",
    country: "India",
    sport: "Hockey",
    gender: "Female",
    medals: { gold: 0, silver: 0, bronze: 0, total: 0 },
    participations: [
      { year: 2016, city: "Rio", event: "Women's Hockey", medal: null, result: "12th Place" },
      { year: 2020, city: "Tokyo", event: "Women's Hockey", medal: null, result: "4th Place" }
    ],
    personalBest: "Olympic 4th Place 2020",
    worldRecords: 0,
    activeYears: "2008-Present",
    achievements: ["Padma Shri", "FIH Women's Player of the Year", "Asian Games Bronze"]
  },
  {
    name: "Savita Punia",
    country: "India",
    sport: "Hockey",
    gender: "Female",
    medals: { gold: 0, silver: 0, bronze: 0, total: 0 },
    participations: [
      { year: 2016, city: "Rio", event: "Women's Hockey", medal: null, result: "12th Place" },
      { year: 2020, city: "Tokyo", event: "Women's Hockey", medal: null, result: "4th Place" }
    ],
    personalBest: "Olympic 4th Place 2020",
    worldRecords: 0,
    activeYears: "2008-Present",
    achievements: ["Asian Games Bronze", "Asia Cup Gold", "Arjuna Award"]
  },

  // INTERNATIONAL HOCKEY STARS
  {
    name: "Jamie Dwyer",
    country: "Australia",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 1, silver: 0, bronze: 2, total: 3 },
    participations: [
      { year: 2004, city: "Athens", event: "Men's Hockey", medal: "Gold", result: "Gold Medal" },
      { year: 2008, city: "Beijing", event: "Men's Hockey", medal: "Bronze", result: "Bronze Medal" },
      { year: 2012, city: "London", event: "Men's Hockey", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "5-time FIH Player of the Year",
    worldRecords: 0,
    activeYears: "2001-2016",
    achievements: ["World Cup winner", "Commonwealth Games Gold", "FIH Hall of Fame"]
  },
  {
    name: "Teun de Nooijer",
    country: "Netherlands",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 2, silver: 2, bronze: 0, total: 4 },
    participations: [
      { year: 1996, city: "Atlanta", event: "Men's Hockey", medal: "Gold", result: "Gold Medal" },
      { year: 2000, city: "Sydney", event: "Men's Hockey", medal: "Silver", result: "Silver Medal" },
      { year: 2004, city: "Athens", event: "Men's Hockey", medal: "Silver", result: "Silver Medal" },
      { year: 2012, city: "London", event: "Men's Hockey", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "4 Olympic medals",
    worldRecords: 0,
    activeYears: "1994-2012",
    achievements: ["FIH Player of the Year", "World Cup winner", "Dutch legend"]
  },
  {
    name: "Luciana Aymar",
    country: "Argentina",
    sport: "Hockey",
    gender: "Female",
    medals: { gold: 0, silver: 2, bronze: 2, total: 4 },
    participations: [
      { year: 2000, city: "Sydney", event: "Women's Hockey", medal: "Silver", result: "Silver Medal" },
      { year: 2004, city: "Athens", event: "Women's Hockey", medal: "Bronze", result: "Bronze Medal" },
      { year: 2008, city: "Beijing", event: "Women's Hockey", medal: "Bronze", result: "Bronze Medal" },
      { year: 2012, city: "London", event: "Women's Hockey", medal: "Silver", result: "Silver Medal" }
    ],
    personalBest: "8-time FIH Player of the Year",
    worldRecords: 0,
    activeYears: "1998-2014",
    achievements: ["Greatest female hockey player", "World Cup winner", "FIH Hall of Fame"]
  },
  {
    name: "Sohail Abbas",
    country: "Pakistan",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2000, city: "Sydney", event: "Men's Hockey", medal: null, result: "4th Place" },
      { year: 2004, city: "Athens", event: "Men's Hockey", medal: null, result: "5th Place" }
    ],
    personalBest: "World record 348 goals",
    worldRecords: 1,
    activeYears: "1998-2012",
    achievements: ["Most international goals", "World Cup 1994 Gold", "Asian Games Gold"]
  },
  {
    name: "Florian Fuchs",
    country: "Germany",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 1, silver: 0, bronze: 0, total: 1 },
    participations: [
      { year: 2012, city: "London", event: "Men's Hockey", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "Olympic Gold 2012",
    worldRecords: 0,
    activeYears: "2009-Present",
    achievements: ["FIH Young Player of the Year", "European Champion"]
  },
  {
    name: "Eva de Goede",
    country: "Netherlands",
    sport: "Hockey",
    gender: "Female",
    medals: { gold: 2, silver: 0, bronze: 0, total: 2 },
    participations: [
      { year: 2008, city: "Beijing", event: "Women's Hockey", medal: "Gold", result: "Gold Medal" },
      { year: 2012, city: "London", event: "Women's Hockey", medal: "Gold", result: "Gold Medal" },
      { year: 2020, city: "Tokyo", event: "Women's Hockey", medal: null, result: "Silver Medal" }
    ],
    personalBest: "2 Olympic Gold medals",
    worldRecords: 0,
    activeYears: "2006-Present",
    achievements: ["FIH Player of the Year", "World Cup winner", "European Champion"]
  },
  {
    name: "Gonzalo Peillat",
    country: "Argentina",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 1, silver: 0, bronze: 0, total: 1 },
    participations: [
      { year: 2016, city: "Rio", event: "Men's Hockey", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "Olympic Gold 2016",
    worldRecords: 0,
    activeYears: "2010-Present",
    achievements: ["Olympic Gold Medalist", "Pan American Games Gold"]
  },
  {
    name: "Alexander Hendrickx",
    country: "Belgium",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 1, silver: 0, bronze: 0, total: 1 },
    participations: [
      { year: 2016, city: "Rio", event: "Men's Hockey", medal: "Silver", result: "Silver Medal" },
      { year: 2020, city: "Tokyo", event: "Men's Hockey", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "Olympic Gold 2020",
    worldRecords: 0,
    activeYears: "2010-Present",
    achievements: ["Olympic Gold Medalist", "World Cup winner", "FIH Player of the Year nominee"]
  },

  // MORE INDIAN HOCKEY PLAYERS (Current Team)
  {
    name: "Surender Kumar",
    country: "India",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2016, city: "Rio", event: "Men's Hockey", medal: null, result: "8th Place" },
      { year: 2020, city: "Tokyo", event: "Men's Hockey", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "Olympic Bronze 2020",
    worldRecords: 0,
    activeYears: "2014-Present",
    achievements: ["Olympic Bronze Medalist", "Asian Champions Trophy"]
  },
  {
    name: "Lalit Kumar Upadhyay",
    country: "India",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2016, city: "Rio", event: "Men's Hockey", medal: null, result: "8th Place" },
      { year: 2020, city: "Tokyo", event: "Men's Hockey", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "Olympic Bronze 2020",
    worldRecords: 0,
    activeYears: "2014-Present",
    achievements: ["Olympic Bronze Medalist", "Asian Games Bronze"]
  },
  {
    name: "Mandeep Singh",
    country: "India",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2016, city: "Rio", event: "Men's Hockey", medal: null, result: "8th Place" },
      { year: 2020, city: "Tokyo", event: "Men's Hockey", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "Olympic Bronze 2020",
    worldRecords: 0,
    activeYears: "2013-Present",
    achievements: ["Olympic Bronze Medalist", "Asian Champions Trophy"]
  },
  {
    name: "Simranjeet Singh",
    country: "India",
    sport: "Hockey",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2020, city: "Tokyo", event: "Men's Hockey", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "Olympic Bronze 2020",
    worldRecords: 0,
    activeYears: "2018-Present",
    achievements: ["Olympic Bronze Medalist", "Scored in Olympic bronze medal match"]
  },

  // ========== INDIA ATHLETES ==========
  {
    name: "Neeraj Chopra",
    country: "India",
    sport: "Athletics",
    gender: "Male",
    medals: { gold: 1, silver: 0, bronze: 0, total: 1 },
    participations: [
      { year: 2020, city: "Tokyo", event: "Javelin Throw", medal: "Gold", result: "87.58m" }
    ],
    personalBest: "89.94m",
    worldRecords: 0,
    activeYears: "2016-Present",
    achievements: ["First Indian to win Olympic gold in athletics", "Asian Games Gold Medalist"]
  },
  {
    name: "PV Sindhu",
    country: "India", 
    sport: "Badminton",
    gender: "Female",
    medals: { gold: 0, silver: 1, bronze: 1, total: 2 },
    participations: [
      { year: 2016, city: "Rio", event: "Badminton Women's Singles", medal: "Silver", result: "Finalist" },
      { year: 2020, city: "Tokyo", event: "Badminton Women's Singles", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "World Champion 2019",
    worldRecords: 0,
    activeYears: "2009-Present",
    achievements: ["First Indian woman to win Olympic silver", "World Championships Gold"]
  },
  {
    name: "Saina Nehwal",
    country: "India",
    sport: "Badminton", 
    gender: "Female",
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2012, city: "London", event: "Badminton Women's Singles", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "World No. 1 Ranking",
    worldRecords: 0,
    activeYears: "2006-2022",
    achievements: ["First Indian badminton player to win Olympic medal", "Commonwealth Games Gold"]
  },
  {
    name: "Mary Kom",
    country: "India",
    sport: "Boxing",
    gender: "Female", 
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2012, city: "London", event: "Boxing Women's Flyweight", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "6-time World Champion",
    worldRecords: 0,
    activeYears: "2000-2021",
    achievements: ["Most World Championships gold medals", "Padma Bhushan Awardee"]
  },
  {
    name: "Abhinav Bindra",
    country: "India",
    sport: "Shooting",
    gender: "Male",
    medals: { gold: 1, silver: 0, bronze: 0, total: 1 },
    participations: [
      { year: 2008, city: "Beijing", event: "10m Air Rifle", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "Olympic Gold Medalist",
    worldRecords: 0,
    activeYears: "1998-2016",
    achievements: ["First Indian to win individual Olympic gold", "World Champion"]
  },
  {
    name: "Vijender Singh",
    country: "India",
    sport: "Boxing",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2008, city: "Beijing", event: "Boxing Middleweight", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "World No. 1 Ranking",
    worldRecords: 0,
    activeYears: "2003-2019",
    achievements: ["First Indian boxer to win Olympic medal", "Asian Games Gold"]
  },
  {
    name: "Yogeshwar Dutt",
    country: "India",
    sport: "Wrestling",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2012, city: "London", event: "Wrestling Men's 60kg", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "Asian Games Gold",
    worldRecords: 0,
    activeYears: "1998-2016",
    achievements: ["Olympic Bronze Medalist", "Commonwealth Games Champion"]
  },
  {
    name: "Gagan Narang",
    country: "India",
    sport: "Shooting",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2012, city: "London", event: "10m Air Rifle", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "Olympic Bronze Medalist",
    worldRecords: 0,
    activeYears: "2002-2021",
    achievements: ["4 Gold Medals at 2010 Commonwealth Games", "World Cup medalist"]
  },

  // ========== USA ATHLETES ==========
  {
    name: "Michael Phelps",
    country: "United States",
    sport: "Swimming", 
    gender: "Male",
    medals: { gold: 23, silver: 3, bronze: 2, total: 28 },
    participations: [
      { year: 2004, city: "Athens", event: "Swimming", medal: "Gold", result: "6 Gold Medals" },
      { year: 2008, city: "Beijing", event: "Swimming", medal: "Gold", result: "8 Gold Medals" },
      { year: 2012, city: "London", event: "Swimming", medal: "Gold", result: "4 Gold Medals" },
      { year: 2016, city: "Rio", event: "Swimming", medal: "Gold", result: "5 Gold Medals" }
    ],
    personalBest: "23 Olympic Gold Medals",
    worldRecords: 39,
    activeYears: "2000-2016",
    achievements: ["Most Olympic medals of all time", "Most Olympic gold medals"]
  },
  {
    name: "Katie Ledecky",
    country: "United States",
    sport: "Swimming",
    gender: "Female",
    medals: { gold: 7, silver: 3, bronze: 0, total: 10 },
    participations: [
      { year: 2012, city: "London", event: "800m Freestyle", medal: "Gold", result: "Gold Medal" },
      { year: 2016, city: "Rio", event: "Swimming", medal: "Gold", result: "4 Gold Medals" },
      { year: 2020, city: "Tokyo", event: "Swimming", medal: "Gold", result: "2 Gold Medals" }
    ],
    personalBest: "14 World Championship gold medals",
    worldRecords: 8,
    activeYears: "2012-Present",
    achievements: ["Most world championship gold medals", "World record holder"]
  },
  {
    name: "Simone Biles",
    country: "United States",
    sport: "Gymnastics",
    gender: "Female",
    medals: { gold: 4, silver: 1, bronze: 2, total: 7 },
    participations: [
      { year: 2016, city: "Rio", event: "Gymnastics", medal: "Gold", result: "4 Gold Medals" },
      { year: 2020, city: "Tokyo", event: "Gymnastics", medal: "Bronze", result: "2 Bronze Medals" }
    ],
    personalBest: "Most World Championship medals",
    worldRecords: 0,
    activeYears: "2013-Present",
    achievements: ["Most decorated American gymnast", "World Champion"]
  },
  {
    name: "Usain Bolt",
    country: "Jamaica",
    sport: "Athletics",
    gender: "Male", 
    medals: { gold: 8, silver: 0, bronze: 0, total: 8 },
    participations: [
      { year: 2008, city: "Beijing", event: "100m", medal: "Gold", result: "9.69s" },
      { year: 2012, city: "London", event: "100m", medal: "Gold", result: "9.63s" },
      { year: 2016, city: "Rio", event: "100m", medal: "Gold", result: "9.81s" }
    ],
    personalBest: "9.58s (100m World Record)",
    worldRecords: 3,
    activeYears: "2004-2017",
    achievements: ["Triple triple Olympic champion", "World Record holder 100m & 200m"]
  },
  {
    name: "Allyson Felix",
    country: "United States",
    sport: "Athletics",
    gender: "Female",
    medals: { gold: 7, silver: 3, bronze: 1, total: 11 },
    participations: [
      { year: 2008, city: "Beijing", event: "200m", medal: "Silver", result: "Silver Medal" },
      { year: 2012, city: "London", event: "200m", medal: "Gold", result: "Gold Medal" },
      { year: 2016, city: "Rio", event: "400m", medal: "Silver", result: "Silver Medal" },
      { year: 2020, city: "Tokyo", event: "400m", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "Most medals by female track athlete",
    worldRecords: 0,
    activeYears: "2003-2022",
    achievements: ["Most decorated female track athlete", "World Champion"]
  },

  // ========== CHINA ATHLETES ==========
  {
    name: "Zhang Shan",
    country: "China",
    sport: "Shooting",
    gender: "Female",
    medals: { gold: 1, silver: 0, bronze: 0, total: 1 },
    participations: [
      { year: 1992, city: "Barcelona", event: "Skeet", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "Olympic Gold Medalist",
    worldRecords: 0,
    activeYears: "1989-2000",
    achievements: ["First woman to win mixed gender shooting event"]
  },
  {
    name: "Lin Dan",
    country: "China",
    sport: "Badminton",
    gender: "Male",
    medals: { gold: 2, silver: 0, bronze: 0, total: 2 },
    participations: [
      { year: 2008, city: "Beijing", event: "Badminton Men's Singles", medal: "Gold", result: "Gold Medal" },
      { year: 2012, city: "London", event: "Badminton Men's Singles", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "Super Dan",
    worldRecords: 0,
    activeYears: "2000-2020",
    achievements: ["Two-time Olympic champion", "Five-time World Champion"]
  },
  {
    name: "Ma Long",
    country: "China",
    sport: "Table Tennis",
    gender: "Male",
    medals: { gold: 5, silver: 0, bronze: 0, total: 5 },
    participations: [
      { year: 2012, city: "London", event: "Table Tennis Team", medal: "Gold", result: "Gold Medal" },
      { year: 2016, city: "Rio", event: "Table Tennis Singles", medal: "Gold", result: "Gold Medal" },
      { year: 2020, city: "Tokyo", event: "Table Tennis Singles", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "Grand Slam champion",
    worldRecords: 0,
    activeYears: "2003-Present",
    achievements: ["Male table tennis Grand Slam", "World Champion"]
  },

  // ========== MORE COUNTRIES ==========
  {
    name: "Kohei Uchimura",
    country: "Japan",
    sport: "Gymnastics",
    gender: "Male",
    medals: { gold: 3, silver: 4, bronze: 0, total: 7 },
    participations: [
      { year: 2008, city: "Beijing", event: "Team All-Around", medal: "Silver", result: "Silver Medal" },
      { year: 2012, city: "London", event: "Individual All-Around", medal: "Gold", result: "Gold Medal" },
      { year: 2016, city: "Rio", event: "Individual All-Around", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "King of Gymnastics",
    worldRecords: 0,
    activeYears: "2007-2021",
    achievements: ["Two-time Olympic all-around champion", "10-time World Champion"]
  },
  {
    name: "Novak Djokovic",
    country: "Serbia",
    sport: "Tennis",
    gender: "Male",
    medals: { gold: 1, silver: 0, bronze: 1, total: 2 },
    participations: [
      { year: 2008, city: "Beijing", event: "Tennis Singles", medal: "Bronze", result: "Bronze Medal" },
      { year: 2020, city: "Tokyo", event: "Tennis Singles", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "24 Grand Slam titles",
    worldRecords: 0,
    activeYears: "2003-Present",
    achievements: ["Career Golden Masters", "Most weeks at World No. 1"]
  },
  {
    name: "Elaine Thompson-Herah",
    country: "Jamaica",
    sport: "Athletics",
    gender: "Female",
    medals: { gold: 5, silver: 0, bronze: 0, total: 5 },
    participations: [
      { year: 2016, city: "Rio", event: "100m", medal: "Gold", result: "Gold Medal" },
      { year: 2020, city: "Tokyo", event: "100m", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "10.54s (100m)",
    worldRecords: 0,
    activeYears: "2013-Present",
    achievements: ["Double sprint champion", "World Championship medalist"]
  },
  {
    name: "Caeleb Dressel",
    country: "United States",
    sport: "Swimming",
    gender: "Male",
    medals: { gold: 7, silver: 0, bronze: 0, total: 7 },
    participations: [
      { year: 2016, city: "Rio", event: "Swimming", medal: "Gold", result: "2 Gold Medals" },
      { year: 2020, city: "Tokyo", event: "Swimming", medal: "Gold", result: "5 Gold Medals" }
    ],
    personalBest: "Multiple world records",
    worldRecords: 3,
    activeYears: "2015-Present",
    achievements: ["7 Olympic gold medals", "World Champion"]
  },
  {
    name: "Mondo Duplantis",
    country: "Sweden",
    sport: "Athletics",
    gender: "Male",
    medals: { gold: 1, silver: 0, bronze: 0, total: 1 },
    participations: [
      { year: 2020, city: "Tokyo", event: "Pole Vault", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "6.23m World Record",
    worldRecords: 1,
    activeYears: "2015-Present",
    achievements: ["World record holder", "World Champion"]
  },
  {
    name: "Shelly-Ann Fraser-Pryce",
    country: "Jamaica",
    sport: "Athletics",
    gender: "Female",
    medals: { gold: 3, silver: 4, bronze: 0, total: 7 },
    participations: [
      { year: 2008, city: "Beijing", event: "100m", medal: "Gold", result: "Gold Medal" },
      { year: 2012, city: "London", event: "100m", medal: "Gold", result: "Gold Medal" },
      { year: 2020, city: "Tokyo", event: "100m", medal: "Silver", result: "Silver Medal" }
    ],
    personalBest: "10.60s (100m)",
    worldRecords: 0,
    activeYears: "2007-Present",
    achievements: ["Two-time Olympic champion", "World Champion"]
  },
  {
    name: "Adam Peaty",
    country: "Great Britain",
    sport: "Swimming",
    gender: "Male",
    medals: { gold: 3, silver: 2, bronze: 0, total: 5 },
    participations: [
      { year: 2016, city: "Rio", event: "100m Breaststroke", medal: "Gold", result: "Gold Medal" },
      { year: 2020, city: "Tokyo", event: "100m Breaststroke", medal: "Gold", result: "Gold Medal" }
    ],
    personalBest: "56.88s World Record",
    worldRecords: 1,
    activeYears: "2012-Present",
    achievements: ["World record holder", "World Champion"]
  },
  {
    name: "Rohan Bopanna",
    country: "India",
    sport: "Tennis",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 0, total: 0 },
    participations: [
      { year: 2016, city: "Rio", event: "Tennis Doubles", medal: null, result: "Quarterfinal" },
      { year: 2020, city: "Tokyo", event: "Tennis Doubles", medal: null, result: "Second Round" }
    ],
    personalBest: "World No. 3 in Doubles",
    worldRecords: 0,
    activeYears: "2003-Present",
    achievements: ["Grand Slam mixed doubles champion", "Davis Cup player"]
  },
  {
    name: "Sania Mirza",
    country: "India",
    sport: "Tennis",
    gender: "Female",
    medals: { gold: 0, silver: 0, bronze: 0, total: 0 },
    participations: [
      { year: 2008, city: "Beijing", event: "Tennis Doubles", medal: null, result: "Quarterfinal" },
      { year: 2016, city: "Rio", event: "Tennis Doubles", medal: null, result: "First Round" }
    ],
    personalBest: "World No. 1 in Doubles",
    worldRecords: 0,
    activeYears: "2003-2023",
    achievements: ["6 Grand Slam titles", "First Indian woman to win WTA title"]
  },
  {
    name: "Bajrang Punia",
    country: "India",
    sport: "Wrestling",
    gender: "Male",
    medals: { gold: 0, silver: 0, bronze: 1, total: 1 },
    participations: [
      { year: 2020, city: "Tokyo", event: "Wrestling 65kg", medal: "Bronze", result: "Bronze Medal" }
    ],
    personalBest: "World Championship Silver",
    worldRecords: 0,
    activeYears: "2013-Present",
    achievements: ["Asian Games Gold", "Commonwealth Games Champion"]
  },
  {
    name: "Ravi Kumar Dahiya",
    country: "India",
    sport: "Wrestling",
    gender: "Male",
    medals: { gold: 0, silver: 1, bronze: 0, total: 1 },
    participations: [
      { year: 2020, city: "Tokyo", event: "Wrestling 57kg", medal: "Silver", result: "Silver Medal" }
    ],
    personalBest: "World Championship Silver",
    worldRecords: 0,
    activeYears: "2017-Present",
    achievements: ["Olympic Silver Medalist", "Asian Champion"]
  }
];

async function importCompleteAthleteData() {
  try {
    console.log('📥 Importing complete athlete data with hockey players...');
    
    // Clear existing data
    await Athlete.deleteMany({});
    console.log('🗑️ Cleared existing athlete data');
    
    // Insert complete data
    await Athlete.insertMany(completeAthleteData);
    console.log(`✅ Successfully imported ${completeAthleteData.length} athlete records`);
    
    // Show summary by country
    const countries = await Athlete.aggregate([
      { $group: { _id: '$country', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    console.log('\n🏃‍♂️ Athlete Distribution by Country:');
    countries.forEach(country => {
      console.log(`- ${country._id}: ${country.count} athletes`);
    });
    
    // Show summary by sport
    const sports = await Athlete.aggregate([
      { $group: { _id: '$sport', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    console.log('\n🎯 Athlete Distribution by Sport:');
    sports.forEach(sport => {
      console.log(`- ${sport._id}: ${sport.count} athletes`);
    });

    // Show hockey players count
    const hockeyPlayers = await Athlete.countDocuments({ sport: 'Hockey' });
    console.log(`\n🏑 Total Hockey Players: ${hockeyPlayers}`);
    
    mongoose.connection.close();
    console.log('\n🎉 Complete athlete data import successful!');
    
  } catch (error) {
    console.error('❌ Import error:', error);
    mongoose.connection.close();
  }
}

importCompleteAthleteData();