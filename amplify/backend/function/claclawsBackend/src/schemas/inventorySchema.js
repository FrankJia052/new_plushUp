const mongoose=require("mongoose");
const Schema = mongoose.Schema;

const inventorySchema = new Schema({
    user:{
        type:mongoose.Schema.ObjectId,
        ref:'User'
    },

    // In Inventory we can have multiple items that represent prizes
    prizes:[
        {
            type:mongoose.Types.ObjectId,
            ref:"Prize",
        }
    ],

    isActive: {
        type: Boolean,
        default: true,
    },
    updatedAt: {
        type: Date
    },
    createdAt: {
        type: Date,
        default: Date.now()
    }
})

module.exports = mongoose.model("Inventory", inventorySchema)