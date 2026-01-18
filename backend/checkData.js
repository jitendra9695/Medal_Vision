const mongoose = require('mongoose');
require('dotenv').config();

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const OlympicsData = require('./models/OlympicsData');

async function checkData() {
  try {
    console.log(' Checking database data...');
    
    // All countries list
    const countries = await OlympicsData.distinct('country');
    console.log('\n All countries in database:');
    countries.sort().forEach((country, index) => {
      console.log(`${index + 1}. ${country}`);
    });
    
    // Check India specifically
    console.log('\n🇮🇳 Searching for India data...');
    const indiaData = await OlympicsData.find({ 
      $or: [
        { country: 'India' },
        { country: { $regex: 'india', $options: 'i' } },
        { noc: 'IND' }
      ]
    });
    
    console.log(`India records found: ${indiaData.length}`);
    if (indiaData.length > 0) {
      console.log('Sample India record:', indiaData[0]);
    }
    
    // Check what's in the database
    console.log('\n Sample records from database:');
    const sample = await OlympicsData.find().limit(5);
    sample.forEach(record => {
      console.log(`Country: "${record.country}", Year: ${record.year}, Medals: ${record.total}`);
    });
    
    mongoose.connection.close();
    
  } catch (error) {
    console.error('Error:', error);
    mongoose.connection.close();
  }
}

checkData();