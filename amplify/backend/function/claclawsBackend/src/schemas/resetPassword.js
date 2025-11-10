const mongoose = require('mongoose')
const Schema = mongoose.Schema

const resetPasswordSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    resetKey: {
        type: String,
        required: [true, 'reset key missing'],
        unique: true
    },
    expireDate: {
        type: Date,
        default: new Date().getHours() + 1
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    createdAt: {
        type: Date,
        default: Date.now(),
        expires: 24 * 60 * 60
    },
    updatedAt: {
        type: Date,        
    },    
})

module.exports = mongoose.model('ResetPassword', resetPasswordSchema)