const mongoose = require("mongoose")
const Schema = mongoose.Schema
const moment = require('moment')
const utils = require('../helper/utils')

const getCurrentYear = () => {
    return parseInt(moment().format('YYYY'))
}

const getDaysInSpecificMonth = (year, month) => {
    return parseInt(moment([year, month - 1]).daysInMonth())
}

const MAX_YEAR = 9999
const MIN_MONTH = 1
const MAX_MONTH = 12

const extraRewardSchema = new Schema({
    id: {
        type: Number,
        unique: [true, "id must be unique"],     
    },
    year: {
        type: Number,
        min: [getCurrentYear(), `year shouldn't be less than current year`],
        max: [MAX_YEAR, `year can not exceed the maximum of ${MAX_YEAR}`],
        validate: {
            validator: Number.isInteger,
            message: 'year is not an integer value'
        },
        default: getCurrentYear()
    },
    month: {
        type: Number,
        min: [MIN_MONTH, `month shouldn't be less than ${MIN_MONTH}`],
        max: [MAX_MONTH, `month can not exceed thet maxium of ${MAX_MONTH}`],
        validate: {
            validator: Number.isInteger,
            message: 'month is not an integer value'
        },
        required: [true, 'month is missing'],
    },
    daysForRewards: {
        type: Number,
        min: [1, "days for rewards is out of range"],
        required: [true, "Missing the days for rewards"],
        validate: [
            {   
                validator: Number.isInteger,
                message: 'days for reward is not an integer value',
            },
            {
                validator: function(v) {
                    const daysInMonth = getDaysInSpecificMonth(this.year, this.month)
                    return v <= daysInMonth
                },
                message: (current, props) => {
                    return `days for rewards is out of range, Year ${props.year} Month ${props.month} only has ${getDaysInSpecificMonth(props.year, props.month)} Days `
                },
            },
        ]
    },
    token: {
        type: Number,
        min: [1, 'minimum value of token is 1'],
        requried: [true, 'missing token'],
        validate: {
            validator: Number.isInteger,
            message: 'token is not an integer value'
        },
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

extraRewardSchema.pre('save', async function(next) {
    if(!this.isNew){
        next()
        return
    }

    const newId = await utils.getNextSequenceValue('userId')
    this.id = newId
    next()
})

module.exports = mongoose.model('ExtraReward', extraRewardSchema)