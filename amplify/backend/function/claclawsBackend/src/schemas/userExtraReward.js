const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userExtraRewardSchema = new Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  }, 
  extraRewardId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ExtraReward',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now()
},
  updatedAt: {
    type: Date,
    default: null
},
  isActive: {
    type: Boolean,
    default: true,
},
});

module.exports = ExtraReward = mongoose.model('UserExtraReward', userExtraRewardSchema);