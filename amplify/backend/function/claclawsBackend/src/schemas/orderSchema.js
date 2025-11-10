const mongoose=require("mongoose");
const Schema = mongoose.Schema;

const orderSchema = new Schema({

    // In one order we can only have one bundle/Product
    bundle:{
        type:mongoose.Schema.ObjectId,
        ref:'Bundle'
    },

    bundleQuantity:{
        type:Number,
        default:0
    },

    totalPrice: {
        type:mongoose.Types.Decimal128,
        default: 0.0
    },

    shippingAddress: {
        type: String,
        required:[true,"Each order should have a shipping address!"]
    },

    user:{
        type:mongoose.Schema.ObjectId,
        ref:'User'
    },
    //Add order date
    order_date: {
        type: Date,
        required: [true,"Order date is required"]
    }

})

module.exports = orderSchema;