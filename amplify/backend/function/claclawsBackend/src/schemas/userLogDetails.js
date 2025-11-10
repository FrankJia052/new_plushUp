const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userLogSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    lastlogin: {
        type: String
    },
    streak: {
        type: Number,
        default: 1,
    },
    //* Flag for whether a user has claimed the reward or not for the day
    claimed: {
        type: Boolean,
        default: false,
    },
    //* Design 1 for reward Claimed Cumulation
    cumulative: {
        type: Number,
        default: 0,
    },
    monthHistory: [{
        type: String
    }
    ],
    logDetails: [{
        type: String
    }],
    extraRewards: [{
        type: String
    }]
})

module.exports = mongoose.model('Userlog', userLogSchema);