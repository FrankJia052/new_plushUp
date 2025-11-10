const mongoose = require('mongoose')
const moment = require('moment')
const utils = require('../helper/utils')
const Schema = mongoose.Schema

const MAX_YEAR = 9999
const MAX_MONTH = 12
const MIN_MONTH = 1

const dailyRewardSchema = new Schema({
    id: {
        type: Number,
        unique: true,
    },
    year: {
        type: Number,
        default: parseInt(moment().format('YYYY')),
        max: [MAX_YEAR, "year is out of the range"],
        min: [parseInt(moment().format('YYYY')), "year is out of the range"],
        validate: [
            {
                validator: Number.isInteger,
                message: 'year format error',
            }
        ]        
    },
    month: {
        type: Number,
        requried: [true, 'missing month in daily reward'],
        max: [MAX_MONTH, 'month is out of range'],
        min: [MIN_MONTH, 'month is out of range'],
        validate: [
            {
                validator: Number.isInteger,
                message: 'month format error'
            },
            {
                validator: function(v) {
                    let flag = true
                    if(this.year === parseInt(moment().format('YYYY') && (this.month < parseInt(moment().format('MM')) + 1))) {
                        flag = false
                    }
                    return flag
                },
                message: 'month should be 1 month ahead'
            },
        ]
    },
    day: {
        type: Number,
        required: [true, "missing day"]
    },
    token: {
        type: Number,
        required: [true, "missing token"]
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    createdAt: {
        type: Date,
        default: Date.now()
    },
    updatedAt: {
        type: Date,
        default: null,
    }
})

dailyRewardSchema.pre('save', async function(next) {
    if(!this.isNew) {
        next()
        return
    }
    if(this.isNew) {
        const newId = await utils.getNextSequenceValue('dailyReward')
        this.id = newId
        next()
    }
})

module.exports = mongoose.model('DailyReward', dailyRewardSchema)