const UserLog = require("../schemas/userLogDetails");
const User = require("../schemas/userSchema");
const rewardMonthSchema = require("../schemas/monthRandomReward");
const Result = require("../helper/results");
const { response } = require("../app");
const monthRandomReward = require("../schemas/monthRandomReward");
const ExtraReward = require('../schemas/extraReward');

module.exports.listUserLogs = async (req, res) => {
  try {
    const { id } = req.body;
    const logs = await UserLog.findOne({ userId: id });
    if(logs){
     return res.json(logs);
    }
    else{
      return res.json({msg:"Log Details for Given User doesn't exists",status:203});
    }

  } catch (err) {
    console.log(err)
    res.json(err);
  }
};

//* Reward claiming Logic when claim we also add the day when it is claimed
module.exports.claim = async (req, res) => {
  let { id, token,date } = req.body;
  //  date=new Date(date).getDate()
  // console.log(today)
  const result = new Result();
  try {
    if (!id) throw "Missing Id";
    const logs = await UserLog.findOne({ userId: id });
    console.log(logs)
    if (!logs) {
      throw "Server does not recognize this user";
    }

    const user = await User.findById(id);
    if (!user) {
      throw "ERROR: Server could not find this user or this user does not exist";
    }


    //* "REWARD ALREADY CLAIMED FOR THE DAY: Reward has already been claimed!";
    console.log(date)
    if (logs.claimed == true) {
      result.setMessage('Reward Already claimed', 201, true)
      result.setData(logs)
      return res.status(result.code).json(result);
    }

    logs.claimed = true;
    logs.monthHistory.push(date)
    console.log(logs.monthHistory);
    logs.cumulative = logs.cumulative + 1;
    const userLogDetails = await logs.save();
    let tokenReward = +token;
    
    // console.log(`Number of days this month ${numDays}`);


    const r = await User.updateOne(
      { _id: id },
      { $set: { token: user.token += tokenReward, updatedAt: new Date() } }
    );
    result.setMessage("Claim successful!", 200, true);
    result.setData(userLogDetails);
    return res.status(result.code).json(result);
  } catch (err) {
    console.log(err)
    result.errorHandler(err, result);
    res.status(result.code).json(result);
  }
};


//~ RANDOM TOKEN GENERATION
//https://stackoverflow.com/questions/11552158/percentage-chance-of-saying-something

/**
 * @returns {number} -> 1 - 80% chance, 3 - 15% chance, 5 - 5% chance
 */

// module.exports.getRandomTokenReward = (req, res) => {
//   const result = new Result();

//   const data = generateRandomTokenReward();

//   result.setMessage("Token value: 1 - 80% chance, 3 - 15% chance, 5 - 5% chance", 200, true);
//   result.setData({ token: data });
//   res.status(result.code).json(result);
// };

// const generateRandomTokenReward = (chance3 = 0.15, chance5 = 0.05) => {
//   const d = Math.random();
//   let result = 0;
//   if (d > chance3) {
//     result = 1;
//   } else if (d > chance5 && d <= chance3) {
//     result = 3;
//   } else if (d <= chance5) {
//     result = 5;
//   }
//   return result;
// }


//~ NOT RANDOM TOKEN LOGIC OF EVEN DAYS ODD DAYS AND MULTIPLE OF 5 LOGIC
// module.exports.getRandomTokenReward = (req, res) => {
//   const result = new Result();
//   try {
//     const today = new Date();
//     const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
//     const tokenRewards = [];
//     for (let day = 1; day <= daysInMonth; day++) {
//       if (day % 2 === 0) {
//         // Even day
//         tokenRewards.push(1);
//       } else if (day % 5 === 0) {
//         // Days divisible by 5 (you can adjust this condition for very few days)
//         tokenRewards.push(10);
//       } else if (day % 3 == 0) {
//         tokenRewards.push(3);
//       } else {
//         tokenRewards.push(1)
//       }
//     }
//     result.setMessage("Token value: 1 - 80% chance, 3 - 15% chance, 5 - 5% chance", 200, true);
//     result.setData({ tokenArray: tokenRewards });
//     return res.status(result.code).json(result);
//   }
//   catch (err) {

//     result.errorHandler(err, result);
//     res.status(result.code).json(result);
//   }

// }


// Generate random prize for month

module.exports.getRandomTokenReward=async (req,res)=>{
  const resultformat=new Result();
  try{
    const {month,year}=req.body;
    if(!month || !year){
      return res.status(400).json({ msg:"Fields missing for to get month reward data"})
    }
     const monthdetails=await monthRandomReward.findOne({$and:[{month:month},{year:year}]})
     if(!monthdetails){
      resultformat.setMessage(`Month name invalid or admin never created month rewards for the ${month} and year ${year}! please contact the claclaws`,203,false);
      return res.status(resultformat.code).json(resultformat);
      
     }
     resultformat.setMessage(`Reward Data for month of ${month} and year ${year}`, 200, true);
       resultformat.setData({ rewardValues:monthdetails });
       res.status(resultformat.code).json(resultformat);

  }catch(err){
    console.log(err)
    resultformat.errorHandler(err, resultformat);
    res.status(resultformat.code).json(resultformat);
  }
}

module.exports.generateRandomPrizeforMonth = async (req, res) => {
  const resultformat = new Result();
  try {
    const { month, year, most, average, less } = req.body;
    if (!month || !year || !most || !average || !less) {
      return res.status(400).json({"msg":"Missing some field for the Api request"})
    }
    const date = new Date();
    const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const monthPrize = [];

    let chance3 = 0.25;
    let chance5 = 0.15;
    let result = 0;

    for (let i = 1; i <= daysInMonth; i++) {
      let d = Math.random();
      if (d > chance3) {
        result = most;
      } else if (d > chance5 && d <= chance3) {
        result = average;
      } else if (d <= chance5) {
        result = less;
      }
      monthPrize.push(result);
    }

    //* If Random Prize for the month exists we just update it else we create it for a particular month

    const monthPrizeDetails = await rewardMonthSchema.findOne({ $and: [{ month: month }, { year: year }] });
    let details;
    if (monthPrizeDetails) {
      monthPrizeDetails.monthArray = monthPrize;
      details=await monthPrizeDetails.save();

    } else {
      // Month and year don't exist, so create a new document
      const monthData = new rewardMonthSchema({
        month,
        year,
        monthArray: monthPrize,
      });
       details=await monthData.save();
    }

    resultformat.setMessage(`Token value: ${most} - 80% chance, ${average} - 15% chance, ${less} - 5% chance`, 200, true);
    resultformat.setData({ data: details });
    return res.status(resultformat.code).json(resultformat);

  } catch (err) {

    console.log("Error =>",err)
    resultformat.errorHandler(err, resultformat);
    res.status(resultformat.code).json(resultformat);
  }
}

module.exports.extraRewardClaim = async (req, res) => {
  const result = new Result();
  const { id, extraRewardId } = req.body;
  try {
    if(!id) throw "Missing User id!";
    if(!extraRewardId) throw "Missing extra reward id!";
    const uLog = await UserLog.findOne({ userId: id });

    if(!uLog) {
      throw "Server does not recognize this user";
    }

    const user = await User.findById(id);

    if(!user) {
      throw "ERROR: Server does not recognize this user or this user does not exist!";
    }
    const extraReward = await ExtraReward.findById(extraRewardId);
    if(!extraReward) {
      throw "Server could not find this extra reward on our records";
    }
    //console.log(uLog.cumulative)
    if(extraReward.day > uLog.cumulative) {
      throw `You need to check in for ${+extraReward.day - +uLog.cumulative} more days to claim this reward`;
    }

    const isExtraRewardExist = await UserLog.findOne({ extraRewards: extraRewardId });

    if(isExtraRewardExist) throw "Sorry this reward has already been claimed";
    //console.log(uLog.extraRewards)
    const r = await User.updateOne(
      { _id: id },
      { $set: { token: user.token += extraReward.token, updatedAt: new Date() }}
    );
    uLog.extraRewards.push(extraRewardId);
    await uLog.save();
    result.setMessage("Extra reward claimed successfully", 200, true);
    result.setData(r);
    res.status(result.code).json(result);
  } catch (err) {
    console.log(err)
    result.errorHandler(err, result);
    res.status(result.code).json(result);
  }
}

//Just to add initial values i.e. 3 days, 1 week, or 1 month
module.exports.createExtraReward = async (req, res) => {
  const result = new Result();
  const data = { token, day } = req.body;
  try {
    if(!data.token && !data.day) throw "Missing required token and day";

    const newExtraReward = new ExtraReward(data);
    await newExtraReward.save();
    result.setData(newExtraReward);
    result.setMessage("Extra reward created!", 200, true);
    res.status(result.code).json(result);
  } catch (err) {
    result.errorHandler(err, result);
    res.status(result.code).json(result);
  }
}


module.exports.getAllExtraRewards = async (req, res) => {
  const result = new Result();
  try {
    const extraRewards = await ExtraReward.find({});
    result.setData(extraRewards);
    result.setMessage("List of extra rewards", 200, true)
    res.status(result.code).json(result);
  } catch (err) {
    result.errorHandler(err, result);
    res.status(result.code).json(result);
  }
}

//TODO DISTNCT DAYS REWARD
module.exports.getExtraRewardsByUser=async (req,res)=>{
  const result = new Result();
  try {
    const extraRewards = await ExtraReward.find({}).limit(3);
    result.setData(extraRewards);
    result.setMessage("List of extra rewards", 200, true)
    res.status(result.code).json(result);
  } catch (err) {
    result.errorHandler(err, result);
    res.status(result.code).json(result);
  }
}