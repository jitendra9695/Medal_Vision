const mongoose = require('mongoose');
const fs = require('fs');
const csv = require('csv-parser');
require('dotenv').config();

const OlympicsData = require('./models/OlympicsData');

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

console.log(' Starting data import...');

const results = [];

// Read cleaned CSV file
fs.createReadStream('../cleaned_olympics.csv')
  .pipe(csv())
  .on('data', (data) => {
    // Transform data for MongoDB
    const record = {
      country: data.Team,
      year: parseInt(data.Year),
      gold: parseInt(data.Gold) || 0,
      silver: parseInt(data.Silver) || 0,
      bronze: parseInt(data.Bronze) || 0,
      total: parseInt(data.Total) || 0,
      noc: data.NOC,
      team: data.Team
    };
    results.push(record);
  })
  .on('end', async () => {
    console.log(` Read ${results.length} records from CSV`);
    
    try {
      // Clear existing data
      await OlympicsData.deleteMany({});
      console.log(' Cleared existing data');
      
      // Insert new data
      await OlympicsData.insertMany(results);
      console.log(` Successfully imported ${results.length} records to MongoDB`);
      
      // Show sample data
      const sample = await OlympicsData.find({ country: 'India' }).sort({ year: 1 });
      console.log('\n🇮🇳 Sample India data:');
      sample.forEach(item => {
        console.log(`${item.year}: ${item.gold} ${item.silver} ${item.bronze} = ${item.total}`);
      });
      
      mongoose.connection.close();
      console.log('\n Data import completed!');
      
    } catch (error) {
      console.error(' Import error:', error);
      mongoose.connection.close();
    }
  });