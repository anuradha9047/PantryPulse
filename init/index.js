const mongoose = require('mongoose');
const initData = require('./data.js');
const Pantry = require('../models/pantry.js');

const MONGO_URL = 'mongodb://127.0.0.1:27017/pantrypulse';

main()
  .then(() => {
    console.log('Connected to DB');
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Pantry.deleteMany({});
  initData.data = initData.data.map((obj) => ({ ...obj, user: '6af488f04e6213b99542de4c' }));
  await Pantry.insertMany(initData.data);
  console.log('Database initialized with sample data.');
};

initDB();
