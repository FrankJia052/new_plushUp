const mongoose=require("mongoose");
const uniqueValidator=require('mongoose-unique-validator')
const Schema=mongoose.Schema;
const Category = require('./categorySchema')
const validator = require('validator')

const prizeSchema=new Schema({
    prizeName:{
        type:String,
        unique:true,
        required:[true,"Prize name is required !"]
    },
    inventories:[
        {
            type:mongoose.Types.ObjectId,
            ref:"Inventory"
        }
    ],
    image: {
        type: String,
        required: [true, "Image is required!"],
        validate: {
            validator: function(v) {
                return validator.isURL(v)
            }
        }
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updateAt: {
        type: Date,
        default: null
    },
    description: String,
    value: Number,
    isActive: {
        type: Boolean,
        default: true,
    },
    category: {
        type: mongoose.Types.ObjectId,
        ref: 'Category',
        required: [true, "category is required"],
        validate: [
            {
                validator: async function (value) {
                    const category = await Category.findById(value)
                    if(!category || category.type !== 'prize') {
                        return false
                    }
                    return true
                },
                message: props => `${props.value} is not a valid category ID!`
            },
        ]
    }
})
prizeSchema.plugin(uniqueValidator);

module.exports = mongoose.model('Prize', prizeSchema);
