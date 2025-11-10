const mongoose = require('mongoose')
const Schema = mongoose.Schema

const userDailyRewardSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    dailyRewardId: {
        type: Schema.Types.ObjectId,
        ref: 'DailyReward',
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
})

module.exports = mongoose.model('UserDailyReward', userDailyRewardSchema)