const ExtraReward = require('../schemas/extraReward')
const Result = require('../helper/results')
const moment = require('moment')
const UserExtraReward = require('../schemas/userExtraReward')
const User = require('../schemas/userSchema')

module.exports.adminCreateExtraReward = async (req, res) => {
    const result = new Result()

    const {year, month, daysForRewards, token} = req.body

    // admin can only set extra reward 1 month ahead
    const currentMonth = parseInt(moment().format('MM'))
    const currentYear = parseInt(moment().format('YYYY'))
    if((month < currentMonth + 1) && year === currentYear) {
        result.setMessage("Must assign extra reward 1 month ahead")
        return res.status(result.code).json(result)
    }
    try {
        
        // check duplicate extra reward
        const duplicateExtraReward = await ExtraReward.find({year: year, month: month, daysForRewards: daysForRewards})
        if(duplicateExtraReward.length > 0) {
            throw 'duplicate data entered'
        }

        const newExtraReward = new ExtraReward({year, month, daysForRewards, token})
        await newExtraReward.save()
        result.setSuccessMessage("new extra reward is created")
        result.setData(newExtraReward)
        return res.status(result.code).json(result)
    } catch (err) {
        console.log(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.claimExtraReward = async (req, res) => {
    const result = new Result()
    const {userId, extraRewardId} = req.body
    const currentYear = parseInt(moment().format('YYYY'))
    const currentMonth = parseInt(moment().format('MM'))
    try {        
        const userExtraReward = await UserExtraReward.findOne({userId, extraRewardId})
        if(userExtraReward) {
            throw "user already claimed this extra reward"
        }

        const [extraReward, user] = await Promise.all([
            ExtraReward.findById(extraRewardId),
            User.findById(userId)
        ])

        // check ids
        if(!ExtraReward) {
            throw "Invalid extra reward id"
        }
        if(!user) {
            throw "Invalid user id"
        }

        // compare the date
        if(extraReward.year !== currentYear || extraReward.month !== currentMonth) {
            throw "Invalid claim time"
        }

        // check the validation of claim
        if(extraReward.daysForRewards > (user.monthlyTotalCheckin || 0)) {
            throw "You need more cumulative check-in days to claim the extra reward "
        }

        // create claim record
        const newUserExtraReward = new UserExtraReward({userId, extraRewardId})
        await newUserExtraReward.save()

        result.setData(newUserExtraReward)
        result.setSuccessMessage("extra reward claimed successfully")
        return res.status(result.code).json(result)
    } catch (err) {
        console.log(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.getExtraRewardForAdmin = async (req, res) => {
    const result = new Result()
    try{
        const extraReward = await ExtraReward.find().sort({year: -1}).sort({month: -1}).sort({daysForRewards: 1})

        result.setData(extraReward)
        result.setSuccessMessage("Admin: get all extra reward successfully")
        return res.status(result.code).json(result)
    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.getExtraRewardForUsers = async (req, res) => {
    const result = new Result()
    const {userId} = req.params
    const currentYear = parseInt(moment().format('YYYY'))
    const currentMonth = parseInt(moment().format('MM'))
    try {
        const userExtraReward = await UserExtraReward.find({userId})
        .populate({
            path: 'extraRewardId',
            match: {year: currentYear, month: currentMonth}
        })

        const filteredRewards = userExtraReward.filter(reward => reward.extraRewardId)

        result.setData(filteredRewards)
        result.setSuccessMessage("get user's extra rewards successfully")
        return res.status(result.code).json(result)
    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.getExtraRewardForPublic = async (req, res) => {
    const result = new Result()
    const currentYear = parseInt(moment().format('YYYY'))
    const currentMonth = parseInt(moment().format('MM'))
    try {
        const extraReward = await ExtraReward.find({year: currentYear, month: currentMonth}).sort({daysForRewards: 1})
        result.setData(extraReward)
        result.setSuccessMessage("get extra rewards successfully")
        return res.status(result.code).json(result)
    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.updateExtraReward = async (req, res) => {
    const result = new Result()
    const { id, year, month, daysForRewards, token } = req.body
    try {
        const extraReward = await ExtraReward.findById(id)
        if(!extraReward) {
            throw 'Invalid extra reward id'
        }
        // admin can only update extra reward 1 month before the specific month
        if((month < parseInt(moment().format('MM')) + 1) && year === parseInt(moment().format('YYYY'))) {
            throw 'update reward date at least 1 month ahead'
        }

        // check duplicate extra reward
        const duplicateExtraReward = await ExtraReward.find({year: year, month: month, daysForRewards: daysForRewards, _id: {$ne: id}})

        if(duplicateExtraReward.length > 0) {
            throw 'duplicate data entered'
        }

        extraReward.year = year || extraReward.year
        extraReward.month = month || extraReward.month
        extraReward.daysForRewards = daysForRewards || extraReward.daysForRewards
        extraReward.token = token || extraReward.token
        extraReward.updatedAt = Date.now()

        await extraReward.save()
        result.setData(extraReward)
        result.setSuccessMessage('extra reward updated successfully')
        return res.status(result.code).json(result)
    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.enableExtraReward = async (req, res) => {
    const result = new Result()
    const {id} = req.params
    try {
        const extraReward = await ExtraReward.findById(id)
        if(!extraReward) {
            throw 'Invalid extra reward id'
        }
        // admin can only update extra reward 1 month before the specific month
        if((extraReward.month < parseInt(moment().format('MM')) + 1) && extraReward.year === parseInt(moment().format('YYYY'))) {
            throw 'update reward date at least 1 month ahead'
        }
        extraReward.isActive = true
        extraReward.updatedAt = Date.now()
        extraReward.save()
        result.setData(extraReward)
        return res.status(result.code).json(result)

    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.disableExtraReward = async (req, res) => {
    const result = new Result()
    const {id} = req.params
    try {
        const extraReward = await ExtraReward.findById(id)
        if(!extraReward) {
            throw 'Invalid extra reward id'
        }
        // admin can only update extra reward 1 month before the specific month
        if((extraReward.month < parseInt(moment().format('MM')) + 1) && extraReward.year === parseInt(moment().format('YYYY'))) {
            throw 'update reward date at least 1 month ahead'
        }
        extraReward.isActive = false
        extraReward.updatedAt = Date.now()
        extraReward.save()
        result.setData(extraReward)
        return res.status(result.code).json(result)

    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.deleteExtraReward = async (req, res) => {
    const result = new Result()
    const {id} = req.params
    try{
        const extraReward = await ExtraReward.findById(id)
        if(!extraReward) {
            throw 'Invalid id'
        }
        // if(extraReward.isActive) {
        //     throw 'Need disable this extraReward first'
        // }
        await extraReward.deleteOne()
        result.setSuccessMessage("extra reward delete successfully")
        return res.status(result.code).json(result)
    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}



// update userExtraReward to user ======== not use
module.exports.updateExtraRewardToUser = async(userId) => {
    const currentYear = parseInt(moment().format('YYYY'))
    const currentMonth = parseInt(moment().format('MM'))
    
        // get all current month actived ExtraReward and all UserExtraRewards for specific user
        const [activeExtraRewards, allUserExtraRewards] = await Promise.all([
        ExtraReward.find({year: currentYear, month: currentMonth, isActive: true}),
        UserExtraReward.find({userId})
    ])

    // create a set of extraReward id to improve performance
    const activeExtraRewardIds = new Set(activeExtraRewards.map(r => r._id.toString()))

    // delete the inactive record in userExtraReward
    const userExtraRewardIdsToDelete = allUserExtraRewards.filter(userReward => !activeExtraRewardIds.has(userReward.extraRewardId.toString()))
        .map(userReward => userReward._id)
    
    if(userExtraRewardIdsToDelete.length) {
        await userExtraReward.deleteMany({_id: { $in: userExtraRewardIdsToDelete}})
    }
    
    // find the records need to create in userExtraReward
    const existingUserExtraRewardIds = new Set(allUserExtraRewards.map(r => r.extraRewardId.toString()))

    const extraRewardIdsToAdd = activeExtraRewards.filter(reward => !existingUserExtraRewardIds.has(reward._id.toString()))
    .map(reward => ({
        userId: userId,
        extraRewardId: reward._id            
    }))
    if (extraRewardIdsToAdd.length) {
        await UserExtraReward.insertMany(extraRewardIdsToAdd)
    }
}

// ============== not use ==============
module.exports.testAddExtraReward = async (req, res) => {
    const result = new Result()
    const currentYear = parseInt(moment().format('YYYY'))
    const currentMonth = parseInt(moment().format('MM'))
    const userId = '6502289d108412244d932bb8'
    try {
        // get all current month actived ExtraReward and all UserExtraRewards for specific user
        const [activeExtraRewards, allUserExtraRewards] = await Promise.all([
            ExtraReward.find({year: currentYear, month: currentMonth, isActive: true}),
            userExtraReward.find()
        ])

        // create a set of extraReward id to improve performance
        const activeExtraRewardIds = new Set(activeExtraRewards.map(r => r._id.toString()))

        // delete the inactive record in userExtraReward
        const userExtraRewardIdsToDelete = allUserExtraRewards.filter(userReward => !activeExtraRewardIds.has(userReward.extraRewardId.toString()))
        .map(userReward => userReward._id)

        if(userExtraRewardIdsToDelete.length) {
            await userExtraReward.deleteMany({_id: { $in: userExtraRewardIdsToDelete}})
        }

        // find the records need to create in userExtraReward
        const existingUserExtraRewardIds = new Set(allUserExtraRewards.map(r => r.extraRewardId.toString()))
        const extraRewardIdsToAdd = activeExtraRewards.filter(reward => !existingUserExtraRewardIds.has(reward._id.toString()))
        .map(reward => ({
            userId: userId,
            extraRewardId: reward._id            
        }))
        if (extraRewardIdsToAdd.length) {
            await userExtraReward.insertMany(extraRewardIdsToAdd)
        }
     
        result.setSuccessMessage("user extra reward updated")
        return res.status(result.code).json(result)

    } catch (err) {
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}