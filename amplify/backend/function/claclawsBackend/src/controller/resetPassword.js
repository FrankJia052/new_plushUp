const Result = require('../helper/results')
const bcrypt = require('bcryptjs')
const crypto = require('crypto')
const User = require('../schemas/userSchema')
const ResetPassword = require('../schemas/resetPassword')
const services = require("../model/services")
const {resetPasswordTemplate} = require("../templates/resetPasswordTemplate")


module.exports.sendResetPassword = async (req, res) => {
    const result = new Result()      
    const { email } = req.body  
    try {
        const user = await User.findOne({email})
        if(!user) {
            throw "email has not been registered"
        }
        if(user?.provider !== 'claclaws') {
            throw "email has been used in other login method"
        }

        // get reset key
        const resetKey = crypto.randomBytes(32).toString("hex")
        const hashedResetKey = await bcrypt.hash(resetKey, 10)

        // send email
        // email include hashedResetKey and user._id 
        const url = `https://clashoftheclaws.com/reset?resetKey=${resetKey}&userId=${user._id}`
        const options = {
            email,
            title: "Reset Password Email form Clash of the Claws",
            body: resetPasswordTemplate(url),
        }

        console.log(`url`, url)
        await services.sendResetPasswordEmail(email, url)

        await ResetPassword.findOneAndUpdate({userId: user._id, isActive: true}, {
            isActive: false,
            updatedAt: Date.now()
        }, {new: true, upsert: false})
        
        const expireDate = new Date()
        expireDate.setHours(expireDate.getHours() + 1)
        const resetPassword = new ResetPassword({
            userId: user._id,
            resetKey: hashedResetKey,
            expireDate,      
        })
        await resetPassword.save()

        result.setSuccessMessage(`a reset email has been sent to ${email}`)        
        return res.status(result.code).json(result)
    } catch (err) {
        console.log(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.resetPassword = async(req, res) => {
    const result = new Result()
    const {resetKey, userId, firstPassword, secondPassword} = req.body
    if(firstPassword !== secondPassword) {
        result.setMessage('password not same')
        return res.status(result.code).json(result)
    }
    try {
        const resetPassword = await ResetPassword.findOne({userId, isActive: true})
        if(!resetPassword) {
            throw 'Invalid reset link'
        }

        // compare resetKey
        const valid = await bcrypt.compare(resetKey, resetPassword.resetKey)
        if(!valid) {
            throw 'Invalid token to reset'
        }

        // compare the expireTime
        const date = new Date()
        if(resetPassword.expireDate < date) {
            throw 'This link has expired'
        }

        // update password
        const hash = await bcrypt.hash(firstPassword, 10)
        await User.findByIdAndUpdate(userId, {password: hash, updatedAt: Date.now()}, {new: true, upsert: false})

        // inactivate the reset password record
        resetPassword.isActive = false
        resetPassword.save()

        result.setMessage("password has been reset successfully")
        
        return res.status(result.code).json(result)
    } catch (err) {
        console.log(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}