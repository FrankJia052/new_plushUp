const user = require('../model/user');
const OtpModel = require("../model/otp");
const services = require('../model/services')
const User = require("../schemas/userSchema")
const Otp = require("../schemas/otpSchema")
const Inventory = require("../schemas/inventorySchema")
const common = require("../model/common")
const utils = require("../helper/utils")
const Result = require('../helper/results')
const consts = require('../helper/consts');
const bcrypt = require('bcryptjs')
const {updateExtraRewardToUser} = require('./extraReward')
const Userlog = require('../schemas/userLogDetails')
const jwt=require('jsonwebtoken');


// const { S3Instance } = require('../config/awsConfig');

//*Checks if the current date is the date of the new month or not
function resetCumulativeVariable(UserLog){
  console.log(UserLog)
  const today=new Date();
  const month= today.getMonth();
  const year=today.getFullYear();
  console.log("Today =>",today);
  console.log("Month =>",month);
  console.log("Year =>",year);
  const firstday=new Date(year,month,1).getDate();
  console.log("First Day",firstday)
  const lastday=new Date(year,month+1,0).getDate();
  console.log("Last Day of the Month =>",lastday);
  
  if(today.getDate()>=firstday && today.getDate()<=lastday){
    return false;
  }
  else{
    return true
  }
}


module.exports.signIn = async (req, res, next) => {
  const result = new Result();
  const { email, password } = req.body
  if (!email) {
    result.setMessage("Sign In: missing email", consts.HttpCode.E401)
    return res.status(result.code).json(result)
  }
  if (!password) {
    result.setMessage("Sign In: missing password", consts.HttpCode.E401)
    return res.status(result.code).json(result)
  }
  try {
    // find user by email
    const user = await User.findOne({ email: email })
    if (!user) {
      result.setMessage("Sign In: Invalid email", consts.HttpCode.E401)
      return res.status(result.code).json(result)
    }

    // password validation
    const token = await common.pwdValidation(password, user)

    const options = {
      // httpOnly: true,
      httpOnly: false,
      expiresIn: '1d'
    }
    // ========== login log ===============
    const today = utils.getFormatedDate(new Date())

    let userlog = await Userlog.findOne({ userId: user._id })

    if (!userlog) {
      userlog = new Userlog({
        userId: user._id,
        logDetails: [today]
      })
      await userlog.save()

      // then update the user document
      user.userLog = userlog._id
      await user.save()
    } else if (userlog.logDetails.includes(today)) {
      userlog.logDetails.push(today)
      await userlog.save()
    }
    // ========== login log ===============

    // update userExtraReward to user
    // await updateExtraRewardToUser(user._id)
   
    res.cookie("jwtcookietoken", token, options);
    result.setData({ ...user.toObject(), authorizationToken: token, })
    return res.status(result.code).json(result);
  }
  catch (err) {
    console.log("err ==> ", err)
    result.errorHandler(err, result, consts.HttpCode.E401);
    return res.status(result.code).json(result);
  }
}

//~ FRANK CODE
// module.exports.signIn = async (req, res, next) => {
//   const result=new Result();
//   const {email, password} = req.body
//   //* Password and Email Validation
//   if(!email) {
//     result.setMessage("Sign In: missing email", consts.HttpCode.E401)
//     return res.status(result.code).json(result)
//   }

//   if(!password) {
//     result.setMessage("Sign In: missing password", consts.HttpCode.E401)
//     return res.status(result.code).json(result)
//   }

//   try{
//     // Find user by email
//     //* Check if the email is valid in database or not
//     const user = await User.findOne({email: email})
//     if(!user) {
//       result.setMessage("Sign In: Invalid email", consts.HttpCode.E401)
//       return res.status(result.code).json(result)
//     }
    
    
//     //* If valid we check for password 
//     //* This function check for password and creates a token and then return the token
//     const token = await common.pwdValidation(password, user)
    
    
//     //* Once the token is created that means the user is logged in atleast one time in his life 

//     //* Date Logic for checking Streak
   
//     //* Present Date
//     let todayDate=new Date();
//     todayDate.setDate(todayDate.getDate());
    
//     //* One Day before today
//     let yesterdayDate=new Date();
//     yesterdayDate.setDate(yesterdayDate.getDate()-1);
//     todayDate = utils.getFormatedDate(todayDate)
//     yesterdayDate = utils.getFormatedDate(yesterdayDate)

//     // console.log("Today Date : ",todayDate);
//     // console.log("Yesterd Day :",yesterdayDate);
//     // process.exit()
    
//     //* Lets check if the userLog Details for the streak
//     let userLogDetails=await Userlog.findOne({userId:user._id});
//     const reset=resetCumulativeVariable(userLogDetails);
//     //* New Month is Started, we reset the cumulative to zero and monthHistory of claimed as empty array
//     if(reset){
//       userLogDetails.cumulative=0;
//       userLogDetails.monthHistory=[];
//       userLogDetails.extraRewards = [];

//     }

//     //* If no userLog, he is login for the first time
//     if(!userLogDetails){
//       const userLogRecord=new Userlog({
//         userId:user._id,
//         lastlogin:null,
//       })
//       userLogRecord.logDetails.push(todayDate);
//       const logRecord=await userLogRecord.save();
//       user.userLog=logRecord._id;
//       // TODO
//       const test=await user.save();
//     }
//     //* User has logged In before and its not the first time
//     else{
//       //* Check if today date exists in User Log
//       if(userLogDetails.lastlogin==null){
//         userLogDetails.lastlogin=userLogDetails.logDetails[0];
//         if(userLogDetails.lastlogin==yesterdayDate){
//           userLogDetails.streak=userLogDetails.streak+1;
//           userLogDetails.logDetails.push(todayDate);
//           //* When we push any new date in array that means its a new day, so we update the claim to false so the user can claim if he has not for that day
//           userLogDetails.claimed=false;
//           userLogDetails.lastlogin=todayDate;          
//         }
        
//         userLogDetails=await userLogDetails.save();
//       }
//       else{
//         //* Streak Calculation Logic
//         // console.log(userLogDetails.lastlogin);
//         // process.exit();
//         if(userLogDetails.lastlogin==todayDate){
//           userLogDetails.streak=userLogDetails.streak;
//         }
//         else if(userLogDetails.lastlogin==yesterdayDate){
//           userLogDetails.streak+=1;
//           userLogDetails.lastlogin=todayDate;
//           userLogDetails.logDetails.push(userLogDetails.lastlogin);
//           //* When we push any new date in array that means its a new day, so we update the claim to false so the user can claim if he has not for that day
//           userLogDetails.claimed=false;
      
//           // console.log("Streak Incremenet User Log Details",userLogDetails)
//         }
//         else{
//           userLogDetails.streak=1;
//           userLogDetails.lastlogin=todayDate;
//           userLogDetails.logDetails.push(userLogDetails.lastlogin);
//           //* When we push any new date in array that means its a new day, so we update the claim to false so the user can claim if he has not for that day
//           userLogDetails.claimed=false;
//         }
//         // console.log("UserLog Final Details",userLogDetails);
//         userLogDetails=await userLogDetails.save();
//       }

//     }

//       const options = {
//         // httpOnly: true,
//         httpOnly: false,
//         expiresIn: '1d'
//       }
      
//       // console.log(userLogDetails)
//       res.cookie("jwtcookietoken", token, options);  
//       result.setData({...user.toObject(), authorizationToken:token})
//     return res.status(result.code).json(result);
//   }
//   catch (err) {
//     console.log("err ==> ", err)
//     result.errorHandler(err, result, consts.HttpCode.E401);
//     return res.status(result.code).json(result);
//   }
// }



//**  Send otp 
module.exports.sendotp = async (req, res) => {
  const result = new Result();
  const { email } = req.body;
  if (!email) {
    result.setMessage("Send Otp: email required.")
    return res.status(result.code).json(result)
  }
  try {
    // check no exist user
    // const userExists = await User.findOne({ email: email })
    // if (userExists) {
    //   throw "User already Exists"
    // }
    // We want to generate unique otp
    let otp = await services.generateUniqueOtp()

    const newOtp = new Otp({ email, otp })

    // console.log(`ARRIVE 1`)
    // send mail
    await services.sendEmailVerification(email, otp)

    // console.log(`ARRIVE 2`)

    await newOtp.save()

    result.setData(newOtp);
    result.setSuccessMessage("Otp sent Successfully");
    res.status(result.code).json(result);
  } catch (err) {
    console.log(err)
    result.errorHandler(err, result, consts.HttpCode.E401)
    res.status(result.code).send(result)
  }
}

/**
 * 
 * @param {*} req 
 * @param {*} res 
 * @returns 
 */
module.exports.signUp = async (req, res) => {
  const result = new Result()
  const { userName, email, password, birth } = req.body

  try {
    // if user exist, throw error
    const userWithSameEmail = await User.findOne({ email })

    if (userWithSameEmail) {
      throw new Error(`Email already exists for ${userWithSameEmail.provider}`)
    }
    // otp check
    await services.otpVarification(req.body, result)

    const hash = await bcrypt.hash(password, 10);

    const newUser = new User({
      userName,
      email,
      password: hash,
      birth: utils.getFormatedDate(birth),
      image: utils.getAvatar(userName),
    })

    // create inventory to user
    const newInventory = new Inventory({ user: newUser._id })
    await newInventory.save()
    newUser.inventory = newInventory._id

    await newUser.save()

    result.setData(newUser)
    result.setSuccessMessage("User Registered Successfully");
    return res.status(result.code).json(result);
  }
  catch (err) {
    console.log("err check ===> ", err)
    result.errorHandler(err, result)
    return res.status(result.code).send(result)
  }
}

  /**
   * 
   * @param {*} req -> The request
   * @param {*} res -> the response
   * Query points or wins using ascending or descending (i.e. v2/claclaws/admin/list?wins=ascending&limit=1) and/or limit the results
   * in the query url 
   */
module.exports.listAllUsers = async (req, res) => {
  const resultformat = new Result();
  let users = null;
  const { points, wins, limit } = req.query;
  try {
    //Must only be either ascending or descending
    if (points && !checkSortVal(points) || wins && !checkSortVal(wins)) {
      throw "ERROR: Invalid filter, must be ascending or descending";
    }
    //const users = await User.find({})
    if (points) {
      users = await User.find({}).sort({ points: points }).limit(limit);
      resultformat.setSuccessMessage(`List of users sorted by points ${points}`);
    } else if (wins) {
      users = await User.find({}).sort({ wins: wins }).limit(limit);
      resultformat.setSuccessMessage(`List of users sorted by ${wins}`);
    } else if (limit) {
      users = await User.find({}).limit(limit);
      resultformat.setSuccessMessage(`List of users limited to ${limit}`);
    } else {
      users = await User.find({});
      resultformat.setSuccessMessage("List of all users");
    }
    //resultformat.setSuccessMessage("List of All Users")
    resultformat.setData(users);
    res.status(resultformat.code).json(resultformat);
  }
  catch (err) {
    resultformat.setMessage(err);
    res.status(resultformat.code).json(resultformat);
  }
}

const checkSortVal = (filter) => {
  return filter == "ascending" || filter == "descending";
}

module.exports.listAllUsersForAdmin = async (req, res) => {
  const result = new Result()
  let { pageSize, currentPage, searchKey } = req.query
  currentPage = +currentPage
  pageSize = +pageSize

  try {
    const query = searchKey ? {
      $or: [
        { userName: { $regex: searchKey, $options: 'i' } },
        { email: { $regex: searchKey, $options: 'i' } }
      ]
    } : {}
    if (!pageSize && !currentPage) {
      const users = await User.find(query).sort({ createAt: 1 })
      const totalData = await User.countDocuments(query)
      result.appendData({totalData, users})
      result.setSuccessMessage("users list for admin successfully")
      return res.status(result.code).json(result)
    } else if (pageSize && currentPage) {
      if (!utils.numberCheck(pageSize) || +pageSize < 1 || +pageSize > 50) {
        throw 'page size is invalid'
      }
      if (!utils.numberCheck(currentPage) || +currentPage < 1) {
        throw 'page number is invalid'
      }

      const users = await User.find(query).sort({ createdAt: 1 }).skip((currentPage - 1) * pageSize).limit(pageSize)
      
      const totalData = await User.countDocuments(query)

      const totalPage = Math.ceil(totalData / pageSize)
      
      if ((currentPage > totalPage) && totalData > 0) {
        throw 'page number is out of range'
      }
      if(searchKey) {
        result.appendData({searchKey})
      }
      if(totalData) {
        result.appendData({totalData})
      }
      if(pageSize && currentPage) {
        result.appendData({totalPage, currentPage, pageSize})
      }

      result.appendData({users})
      result.setSuccessMessage("users list for admin successfully")
      return res.status(result.code).json(result)
    } else {
      result.setMessage('pageSize and currentPage error')
      return res.status(result.code).json(result)
    }
  } catch (err) {
    console.log(err)
    result.errorHandler(err, result)
    return res.status(result.code).json(result)
  }
}

module.exports.getById = async (req, res) => {
  const result = new Result();
  const { id } = req.params
  if (!id) {
    result.setMessage("Find user by Id: missing id")
    return res.status(result.code).json(result)
  }
  try {
    const user = await User.findById(id)
    if (!user) {
      result.setMessage("Find user by Id: invalid id")
      return res.status(result.code).json(result)
    }
    result.setSuccessMessage("User Fetched Successfully");
    result.setData(user);
    return res.status(result.code).json(result);
  } catch (err) {
    result.errorHandler(err, result)
    return res.status(result.code).json(result);
  }
}

module.exports.enable = async (req, res) => {
  const result = new Result();
  const { id } = req.params
  if (!id) {
    result.setMessage("Enable User: missing id")
    return res.status(result.code).json(result)
  }
  try {
    const user = await User.findById(id)
    if (!user) {
      result.setMessage("Enable User: invalid id")
      return res.status(result.code).json(result)
    }
    if (user.isActive) {
      result.setMessage("Enable User: user already actived")
      return res.status(result.code).json(result)
    }
  
    user.isActive = true
    await user.save()
    result.setSuccessMessage("User enabled Successfully");
    // result.setData(user);
    return res.status(result.code).json(result);
  } catch (err) {
    result.errorHandler(err, result)
    return res.status(result.code).json(result);
  }
}

module.exports.disable = async (req, res) => {
  const result = new Result();
  const { id } = req.params
  if (!id) {
    result.setMessage("Disable User: missing id")
    return res.status(result.code).json(result)
  }
  try {
    const user = await User.findById(id)
    if (!user) {
      result.setMessage("Disable User: invalid id")
      return res.status(result.code).json(result)
    }
    if (!user.isActive) {
      result.setMessage("Disable User: user already disabled")
      return res.status(result.code).json(result)
    }

    user.isActive = false
    await user.save()
    result.setSuccessMessage("User disable Successfully");
    // result.setData(user);
    return res.status(result.code).json(result);
  } catch (err) {
    result.errorHandler(err, result)
    return res.status(result.code).json(result);
  }
}


//Todo 
// msg: `add ${req.body.token} tokens succesfsfully` 
module.exports.addToken = async (req, res) => {
  const resultformat = new Result();
  try {
    const User = await user.initialize();
    const result = await user.addToken(User, req.body);
    resultformat.setSuccessMessage("Token Added Successfully");
    resultformat.setData(result);
    res.status(resultformat.code).json(resultformat);

  } catch (err) {
    resultformat.errorHandler(err, resultformat);
    res.status(resultformat.code).json(resultformat)
  }
}


//TODO 
module.exports.subtractToken = async (req, res) => {
  try {

  } catch (err) {

  }
}

module.exports.addFriend = async (req, res) => {
  const resultformat = new Result();
  try {
    let User = await user.initialize();
    let result = await user.addFriend(User, req.body);
    resultformat.setSuccessMessage("Friend Added Successfully");
    resultformat.setData(result)
    res.status(resultformat.code).json(resultformat)
  }
  catch (err) {
    resultformat.errorHandler(err, resultformat)
    res.status(resultformat.code).json(resultformat);
  }
}

module.exports.getByEmail = async (req, res) => {
  const resultformat = new Result();
  try {
    let User = await user.initialize();
    let result = await user.getByEmail(User, req.params.email);
    resultformat.setData(result);
    resultformat.setSuccessMessage("User Details Fetched Successfully");
    res.status(resultformat.code).json(resultformat);

  } catch (err) {
    resultformat.errorHandler(err, resultformat)
    res.status(resultformat.code).json(resultformat);
  }
}

module.exports.changeAddress = async (req, res) => {
  const resultformat = new Result();
  try {
    let User = await user.initialize();
    let result = await user.changeAddress(User, req.body);
    resultformat.setSuccessMessage("Address of the user Changed Successfully");
    resultformat.setData(result);
    res.status(200).json(resultformat);
  } catch (err) {
    resultformat.errorHandler(err, resultformat)
    res.status(resultformat.code).json(resultformat);
  }
}

module.exports.subtractToken = async (req, res) => {
  const resultformat = new Result();
  try {
    let User = await user.initialize();
    let result = await user.subtractToken(User, req.body);
    resultformat.setSuccessMessage("Token Subtracted Successfully");
    resultformat.setData(result);
    res.status(resultformat.code).json(resultformat);
  } catch (err) {
    resultformat.errorHandler(err, resultformat)
    res.status(resultformat.code).json(resultformat);
  }
}

//* NO API OR ROUTE FUTURE USE
module.exports.addGamesPlayed = async (req, res) => {
  const resultformat = new Result();
  try {
    let User = await user.initialize();
    let result = await user.addGamesPlayed(User, req.body);
    resultformat.setData(result);
    resultformat.setSuccessMessage("Games Played")
    res.status(resultformat.code).json(resultformat);
  } catch (err) {
    resultformat.errorHandler(err, resultformat);
    res.status(resultformat.code).json(resultformat)
  }
}

module.exports.changePassword = async (req, res) => {
  const resultformat = new Result();
  try {
    let jwtTokenFromCookie=req.cookies.jwtcookietoken;
    let jwtTokenData=jwt.verify(jwtTokenFromCookie,process.env.JWT_TOKEN);
    let userid=jwtTokenData.user._id;
    let userData=await User.findById(userid);

    if(!userData){
      resultformat.setMessage('Given User does not exists or Auth token expired, please login again!');
      return res.status(resultformat.code).json(resultformat);
    }

    //^ User input old password and then we allow new password to be update
    //^ We first check the old password entered is correct or not

    const {oldpassword,newpassword}=req.body;
    
    let passwordCheck=await bcrypt.compare(oldpassword,userData.password);
    
    if(!passwordCheck){
      resultformat.setMessage("Password Incorrect ! try again or Reset Password");
      return res.status(resultformat.code).json(resultformat);
    }

    if(oldpassword===newpassword){
      resultformat.setMessage("Old password and new Password cannot be same !");
      return res.status(resultformat.code).json(resultformat);
    }

    const changepassword=await bcrypt.hash(newpassword,10);

    const updatePassword=await User.updateOne({_id:userid},{
      $set:{
        password:changepassword
      },
    },
    {
      new:true
    })

    
    resultformat.setMessage("Password Changed Successfully",200,true);
    return res.status(resultformat.code).json(resultformat);
  
  } catch (err) {
    resultformat.errorHandler(err, resultformat)
    res.status(resultformat.code).json(resultformat);
  }
}

//*Send email verification code first before changing password
// module.exports.forgotPassword = async (req, res) => {
//   const resultformat = new Result();
//   try {
//     const User = await user.initialize();
//     const Otp = await OtpModel.initialize();

//     const result = await user.signup(User, Otp, req.body);
//     resultformat.setSuccessMessage("Password Reset successfully");
//     resultformat.setData(result)
//     res.status(resultformat.code).json(resultformat);

//   } catch (err) {
//     resultformat.errorHandler(err, resultformat)
//     res.status(resultformat.code).json(resultformat);
//   }
// }
