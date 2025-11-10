const mongoose = require('mongoose')
const Schema = mongoose.Schema

const emailRegex = /^\S+@\S+\.\S+$/

const messageSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Your name required']
    },
    email: {
        type: String,
        required: [true, 'Email required'],
        match: [emailRegex, "Please enter a valid email address"]
    },
    message: {
        type: String,
        required: [true, 'Message required']
    },
    read: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now()
    },
})

module.exports = mongoose.model('Message', messageSchema)
