const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const pantrySchema = new Schema({
  foodName: {
    type: String,
    required: true,
  },
  foodType: {
    type: String,
    required: true,
  },
  brandName: {
    type: String,
  },

  quantity: {
    type: Number,
    required: true,
  },
  unit: {
    type: String,
    required: true,
  },
  purchaseDate: {
    type: Date,
    required: true,
    default: Date.now,
  },
  entryDate: {
    type: Date,
    default: Date.now,
  },
  expiryDate: {
    type: Date,
    default: Date.now + 15 * 24 * 60 * 60 * 1000,
  },
  status: {
    type: String,
    enum: ['Available', 'Expired', 'Finished', 'Low Stock'],
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
});

const Pantry = mongoose.model('Pantry', pantrySchema);
module.exports = Pantry;
