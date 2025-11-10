const mongoose = require('mongoose')
const Schema = mongoose.Schema

// help count schema's id
const CounterSchema = new Schema({
    _id: String,
    sequence_value: Number
})

module.exports = mongoose.model('Counter', CounterSchema)