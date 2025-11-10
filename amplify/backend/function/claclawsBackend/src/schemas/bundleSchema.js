const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const bundleSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  price: {
    type: mongoose.Types.Decimal128,
    unique: true
  },
  token: {
    type: Number,
    required:[true, 'Token is required'],
    unique: true
  },
  image: {
    type: String,
    dafult: null
  },
  createdAt: {
    type: Date,
    default: null
  },
  updatedAt: {
    type: Date,
    default: null
  },
})

module.exports = bundleSchema;