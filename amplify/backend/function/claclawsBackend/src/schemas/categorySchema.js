const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const categorySchema = new Schema({
  name: {
    type: String,
    required: [true, 'Category name is required!'],
  },
  type: {
    type: String,
    enum: ['prize', 'announcement', 'message'],
    required: [true, 'Category type is required!']
  },
  createdAt: {
    type: Date,
    default: Date.now()
  },
  updatedAt: {
    type: Date,
    default: null
  }
})

module.exports = Category = mongoose.model('Category', categorySchema);