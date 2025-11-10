const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const announcementSchema = new Schema({
    title:{
        type: String,
        required: [true, 'Title is required!']
    },
    content:{
        type: String,
        required: [true, 'Content is required!']
    },
    category: {
        type: mongoose.Types.ObjectId,
        ref: 'Category'
    },
    isActive:{
        type: Boolean,
        default:true
    },
    createdAt: {
        type: Date,
        default: Date.now()
    },
    updatedAt: {
        type: Date,
        default: Date.now()
    },
})

module.exports = mongoose.model('Announcement', announcementSchema)