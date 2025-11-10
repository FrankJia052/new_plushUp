
const mongoose=require("mongoose");
const Schema = mongoose.Schema;

const rewardMonthSchema = new Schema({
    month:{
        type:String,
        required:[true,'Month is Required for generating the random Reward for a particular month']
    },
    year:{
        type:String,
        required:[true,"Year is Required for Generating the reward for particular year"]
    },
    monthArray:[
        {
            type:Number,
        }
    ]

})

module.exports = mongoose.model("MonthReward", rewardMonthSchema);
