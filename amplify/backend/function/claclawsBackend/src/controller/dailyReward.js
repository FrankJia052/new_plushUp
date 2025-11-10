const Result = require('../helper/results')
const DailyReward = require('../schemas/dailyReward')
const UserDailyReward = require('../schemas/userDailyReward')
const User = require('../schemas/userSchema')
const utils = require('../helper/utils')

const moment = require('moment')

// admin can create whole month reward with ramdom prizes
module.exports.createDailyReward = async (req, res) => {
    const result = new Result()
    const {year, month, smallPrize, middlePrize, bigPrize, smallPrizePercentage, middlePrizePercentage, bigPrizePercentage} = req.body
    const currentYear = parseInt(moment().format('YYYY'))
    const currentMonth = parseInt(moment().format('MM'))
    const daysInTheMonth = new Date(year, month, 0).getDate()
    try {
        if((month < currentMonth + 1) && year === currentYear) {
            throw "Must assign extra reward 1 month ahead"
        }

        if(year < currentYear) {
            throw "Must assign extra reward 1 year ahead or in current yaer"
        }

        // find ids if record exist
        let existingRecords = await DailyReward.find({year, month, day: {$in: Array.from({length: daysInTheMonth}, (_, i) => i + 1)}}, 'day id').lean()
        let existingRecordsMap = {}
        existingRecords.forEach(record => {
            existingRecordsMap[record.day] = record.id
        })

        // update the daily rewards
        let newDailyRewardsData = []
        for(let i = 0; i < daysInTheMonth; i++) {
            const day = i + 1
            const id = existingRecordsMap[day] || await utils.getNextSequenceValue('dailyReward')
            const token = utils.getRamdomValue(smallPrize, middlePrize, bigPrize, smallPrizePercentage, middlePrizePercentage, bigPrizePercentage)
            newDailyRewardsData.push({
                updateOne: {
                    filter: {year, month, day},
                    update: {
                        $setOnInsert: {id},
                        $set: {token}               
                    },
                    upsert: true
                }
            })
        }
       
        const newDailyReward = await DailyReward.bulkWrite(newDailyRewardsData)
        
        result.setSuccessMessage('new daily reward is created')
        result.setData(newDailyReward)
        return res.status(result.code).json(result)
    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.getDailyRewardForAdmin = async (req, res) => {
    const result = new Result()
    const { year, month } = req.query
    if((year && !month) || (!year && month)) {
        result.setMessage('parameter error for get daily reward for admin')
        return res.status(result.code).json(result)
    }
    try {
        let option = undefined
        if(year && month) {
            option = {year, month}
        }
        const dailyReward = await DailyReward.find(option).sort({year: -1}).sort({month: -1}).sort({day: 1})

        result.setData(dailyReward)
        result.setSuccessMessage("Admin: get all daily reward successfully")
        return res.status(result.code).json(result)
    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.getDailyRewardForPublic = async (req, res) => {
    const result = new Result()
    const currentYear = parseInt(moment().format('YYYY'))
    const currentMonth = parseInt(moment().format('MM'))
    try {
        const dailyReward = await DailyReward.find({year: currentYear, month: currentMonth}).sort({day: 1})
        result.setData(dailyReward)
        result.setSuccessMessage("get all daily reward successfully")
        return res.status(result.code).json(result)
    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.updateDailyReward = async (req, res) => {
    const result = new Result()
    const {
        //  id,
          year, month, day, token } = req.body
    try {
        // const dailyReward = await DailyReward.findById(id)
        // if(!dailyReward) {
        //     throw 'Invalid daily reward id'
        // }
        // admin can only update extra reward 1 month before the specific month

        const currentYear = parseInt(moment().format('YYYY'))
   
        if((month < parseInt(moment().format('MM')) + 1) && year === parseInt(moment().format('YYYY'))) {
            throw 'update reward date at least 1 month ahead'
        }

        
        if(year < currentYear) {
            throw "Must assign extra reward 1 year ahead or in current yaer"
        }

        // check duplicate extra reward
        const dailyReward = await DailyReward.findOne({year, month, day})
      

        if(!dailyReward) {
            throw 'cannot find matched daily reward'
        }

        // dailyReward.year = year || dailyReward.year
        // dailyReward.month = month || dailyReward.month
        // dailyReward.day = day || dailyReward.day
        dailyReward.token = token || dailyReward.token
        dailyReward.updatedAt = Date.now()

        await dailyReward.save()
        result.setData(dailyReward)
        result.setSuccessMessage('daily reward updated successfully')
        return res.status(result.code).json(result)
    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.enableDailyReward = async (req, res) => {
    const result = new Result()
    const {id} = req.params
    try {
        const dailyReward = await DailyReward.findById(id)
        if(!dailyReward) {
            throw 'Invalid daily reward id'
        }
        // admin can only update extra reward 1 month before the specific month
        if((dailyReward.month < parseInt(moment().format('MM')) + 1) && dailyReward.year === parseInt(moment().format('YYYY'))) {
            throw 'update reward date at least 1 month ahead'
        }
        dailyReward.isActive = true
        dailyReward.updatedAt = Date.now()
        dailyReward.save()
        result.setData(dailyReward)
        return res.status(result.code).json(result)

    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.disableDailyReward = async (req, res) => {
    const result = new Result()
    const {id} = req.params
    try {
        const dailyReward = await DailyReward.findById(id)
        if(!dailyReward) {
            throw 'Invalid daily reward id'
        }
        // admin can only update extra reward 1 month before the specific month
        if((dailyReward.month < parseInt(moment().format('MM')) + 1) && dailyReward.year === parseInt(moment().format('YYYY'))) {
            throw 'update reward date at least 1 month ahead'
        }
        dailyReward.isActive = false
        dailyReward.updatedAt = Date.now()
        dailyReward.save()
        result.setData(dailyReward)
        return res.status(result.code).json(result)

    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.deleteDailyReward = async (req, res) => {
    const result = new Result()
    const {id} = req.params
    try{
        const dailyReward = await DailyReward.findById(id)
        if(!dailyReward) {
            throw 'Invalid id'
        }
        // if(extraReward.isActive) {
        //     throw 'Need disable this extraReward first'
        // }
        await dailyReward.deleteOne()
        result.setSuccessMessage("daily reward delete successfully")
        return res.status(result.code).json(result)
    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

// for user
module.exports.claimDailyReward = async(req, res) => {
    const result = new Result()
    const {userId, dailyRewardId} = req.body
    const currentYear = parseInt(moment().format('YYYY'))
    const currentMonth = parseInt(moment().format('MM'))
    const currentDay = parseInt(moment().format('DD'))
    try {
        const userDailyReward = await UserDailyReward.findOne({userId, dailyRewardId})
        if(userDailyReward) {
            throw "user already claimed this daily reward"
        }
        const [dailyReward, user] = await Promise.all([
            DailyReward.findById(dailyRewardId),
            User.findById(userId)
        ])

        // check ids
        if(!DailyReward) {
            throw 'Invalid daily reward id'
        }
        if(!user) {
            throw 'Invalid user id'
        }

        // compare the date
        if(dailyReward.year !== currentYear || dailyReward.month !== currentMonth || dailyReward.day !== currentDay) {
            throw 'Invalid claim date'
        }

        // create claim record
        const newUserDailyReward = new UserDailyReward({userId, dailyRewardId})
        await newUserDailyReward.save()

        // update user monthly total checkin
        user.monthlyTotalCheckin += 1
        await user.save()

        result.setData(newUserDailyReward)
        result.setSuccessMessage("daily reward claimed successfully")
        return res.status(result.code).json(result)
    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.getDailyRewardForUser = async (req, res) => {
    const result = new Result()
    const {userId} = req.params
    const currentYear = parseInt(moment().format('YYYY'))
    const currentMonth = parseInt(moment().format('MM'))
    try {
        const userDailyReward = await UserDailyReward.find({userId})
        .populate({
            path: 'dailyRewardId',
            match: {year: currentYear, month: currentMonth}
        })
        const filteredRewards = userDailyReward.filter(item => item.dailyRewardId)

        result.setData(filteredRewards)
        result.setSuccessMessage("get user's daily rewards successfully")
        return res.status(result.code).json(result)
    } catch(err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}
