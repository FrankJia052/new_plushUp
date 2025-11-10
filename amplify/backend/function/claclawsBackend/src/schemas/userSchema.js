const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const moment = require('moment')
const validator = require('validator')

const MIN_AGE = 18

const userSchema = new Schema(
    {
        userName: {
            type: String,
            required: [true, "Missing user Name!"],
        },
        email: {
            type: String,
            required: [true, "Missing email!"],
            unique: [true, "Email should be unique"],
            validate: [
                {
                    validator: async function(value) {
                        if(!validator.isEmail(value)) {
                            throw new Error('Invalid email format')
                        }
                    },
                    message: "Email format error"
                }
            ]
        },
        password: {
            type: String,
            required: [true, "Missing password!"]
        },
        birth: {
            type: String,
            required: [true, 'Missing Date of Birth'],
            validate: [
                {
                    validator: function (value) {
                        return /^(\d{4})-(\d{2})-(\d{2})$/.test(value)
                    },
                    message: 'Invalid date format, Please use YYYY-MM-DD.'
                },
                {
                    validator: function (value) {
                        const birthDate = moment(value, 'YYYY-MM-DD')
                        const currentDate = moment()
                        const age = currentDate.diff(birthDate, 'years')
                        return age >= MIN_AGE
                    },
                    message: 'You must be at least 18 years old'
                },
            ]
        },
        provider: {
            type: String,
            default: "claclaws",
            enum: ["claclaws", "google", "facebook"],
        },
        monthlyTotalCheckin: {
            type: Number,
            default: 0,
        },
        clientId: {
            type: String,
            default: null
        },
        token: {
            type: Number,
            default: 0
        },
        wins: {
            type: Number,
            default: 0
        },
        gamePlayed: {
            type: Number,
            default: 0
        },
        // Check this for Default Value
        winRate: {
            type: mongoose.Types.Decimal128,
            default: 0.0
        },
        moneySpent: {
            type: mongoose.Types.Decimal128,
            default: 0.0
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        points: {
            type: Number,
            default: 0
        },
        address: {
            type: String,
        },
        postalCode: {
            type: String,
        },

        // Relationship Attributes with other tables

        // Each User have roles
        roleName: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user'
        },

        // Each User can have only one Inventory
        // It refer to model Inventory that we have created in Invertory because model is the one that communicates with mongoDb and not mongoose
        inventory: {
            type: mongoose.Types.ObjectId,
            ref: "Inventory",
            default: null
        },

        // Each User can have multiple Friends that are basically other User

        friends: [
            {
                type: mongoose.Types.ObjectId,
                ref: "User",
            }
        ],

        // Each User can order have many orders, in each order can only have one token bundle.
        // It refers to the Order schema
        orders: [
            {
                type: mongoose.Types.ObjectId,
                ref: "Order"
            }
        ],
        image: {
            type: String,
            required: true,
        },
        createdAt: {
            type: Date,
            default: Date.now()
        },
        updatedAt: {
            type: Date,
            default: null
        },
        lastDisabledAt: {
            type: Date,
            default: null
        },

        userLog: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'UserLog',
            default: null,
        },
        resetToken:{
            type:String,
            default:null,
        },

        //* Game Fields

        ip:{
            type:String
        },
        fps:{
            type:String
        },
        ping:{
            type:String
        },
        resetToken: {
            token: {
                value: { type: String },
                createdAt: { type: Date }
            }
        }
    })


module.exports = mongoose.model('User', userSchema)
