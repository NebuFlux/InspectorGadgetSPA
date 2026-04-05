// Connect DB and Alert schema
const Mongoose = require('./db');
const Alert = require('./alert');

// Get seed data
const fs = require('fs');
const alerts = JSON.parse(fs.readFileSync('./data/alerts.json', 'utf8'));

// delete existing records and insert seed data
const seedDB = async () => {
    await Alert.deleteMany({});
    await Alert.insertMany(alerts);
};

// Close db connection and exit
seedDB().then( async () => {
    await Mongoose.connection.close();
    process.exit(0);
});