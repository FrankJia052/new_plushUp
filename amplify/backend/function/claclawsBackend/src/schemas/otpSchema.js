const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const otpSchema = new Schema({
    email:{
        type:String,
        required:[true,"Email is required !"]
    },
    otp:{
        type:String,
        required:true,
    },
    createdAt:{
        type:Date,
        default:Date.now(),
        expires:5*60,
    }
})

module.exports = mongoose.model("Otp", otpSchema);

