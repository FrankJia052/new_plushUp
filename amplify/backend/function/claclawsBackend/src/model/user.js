const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Result = require('../helper/results')
const services = require('./services')
const userSchema = require('../schemas/userSchema');
const inventory = require('./inventory');
const otpModel = require('../model/otp')
const common = require("../model/common")

let cachedUser = null;
/**
 * 
 * @returns A mongoose model object that we can use for CRUD operations
 */
module.exports.initialize = async () => {
  if (cachedUser) {
    return cachedUser;
  }

  const db = await mongoose.connect('mongodb+srv://claclaws:dmsolvingclaclaws@clawclaws-beta.m04xbln.mongodb.net/Claclaws');

  const User = db.model('User', userSchema);
  cachedUser = User;
  return User;
}

/**
 * Create
 */

/**
 * 
 * @param {mongoose.Model} User
 * @param {*} userData 
 * @returns a resolved promise if creating a new user is successful, reject if something is wrong when signing up
 */

//Add image to user
// module.exports.signup = async (User,userData, result) => {
//   if(!userData.name || !userData.email || !userData.password || !userData.address || !userData.postalCode) {
//     throw "sign up: missing parameters"      
//   }

//   if (userData.password !== userData.password2) {
//     throw 'Passwords do not match'
//   }
//   else {
//     const filteredUser = await User.findOne({ email: userData.email }).exec()
//     if (filteredUser) {
//       throw 'Email has been Registered !!!!'
//     } 
//     else {
//       try {
//         await otpModel.otpVarification(userData, result)

//         const hash = await bcrypt.hash(userData.password, 10);
//         userData.password = hash;
//         const newUser = new User({
//           name: userData.name,
//           email: userData.email,
//           password: userData.password,
//           address: userData.address,
//           postalCode: userData.postalCode,     
//           createdAt: new Date()
//         })
        
//         await newUser.save();
//         //Get user by email and add the new created inventory to that User
//         const user = await this.getByEmail(User, userData.email);
//         const Inventory = await inventory.initialize();

//         await inventory.create(Inventory, user._id);
//         const inventor = await inventory.getById(Inventory, user._id);

//         await User.updateOne(
//           { _id: user._id },
//           { $set: { 
//             inventory: inventor._id,
//            } }
//         ).exec();

//         return user;
//       }
//       catch (err) {
//         console.log("err check ===> ", err)
//         throw err
//       }
//     }
//   }
// }

/**
 * 
 * @param {mongoose.Model} User
 * @param {*} userData 
 * We have to add email and password in request body
 * @returns a jwt token if signin is successful, rejected if signin has errors i.e. wrong password
 */
module.exports.signin = async (User, userData, UserLog) => {
  try {
    let users = await User.find({ email: userData.email }).exec();
    users = users.map(val => val.toObject());
    if (users.length === 0) {
      throw 'Incorrect username or password';
    }
    else {
      const res = await bcrypt.compare(userData.password, users[0].password);
      if (!res) {
        throw 'Incorrect username or password';
      }
      else {
        const token = jwt.sign({ user: users[0] }, "claclaws69", { expiresIn: "1d" });

        //* Logic for UserLog 
        //* Create a entry in UserLog

        //* Once a token is created that means the user is logged in atleast one time in his life

        const dateFormat = 'en-US';
        const options = { month: 'long', day: '2-digit', year: 'numeric' }

        let todayDate = new Date();
        todayDate.setDate(todayDate.getDate());
        todayDate=todayDate.toLocaleDateString(dateFormat,options);
        // todayDate = todayDate.toLocaleDateString(dateFormat, options)
        
        // let yesterdayDate = new Date();
        // yesterdayDate.setDate(yesterdayDate.getDate()-1);
        // yesterdayDate = yesterdayDate.toLocaleDateString(dateFormat, options)

        const user = await User.findById(users[0]._id);
        const userLogDetailsFound=await UserLog.find({userId:users[0]._id});
        if(userLogDetailsFound.length==0){
          const userLogRecordDocument=new UserLog({
            userId:users[0]._id,
          })
          userLogRecordDocument.logDetails.push(todayDate);
          const logDetailsData=await userLogRecordDocument.save();
          user.userLog=logDetailsData._id;
        }
        else{
          const checkIfDateExistsInLog=userLogDetailsFound[0].logDetails.includes(todayDate);
          if(!checkIfDateExistsInLog){
            userLogDetailsFound[0].logDetails.push(todayDate);
          }
          const logDetailsData=await userLogDetailsFound[0].save();
        }
        // if (user.lastLogin == null) {
        //   let userLogDetails = new UserLog(
        //     {
        //       userId: users[0]._id,
        //     }
        //   )
        //   user.lastLogin = todayDate;
        //   userLogDetails.logDetails.push(user.lastLogin);
          // user.loginStreak = 1;
        //   const logRecord=await userLogDetails.save()
        //   user.userLog=logRecord._id;
        // }

        // else {
        //   let userLogData = await UserLog.find({ userId: users[0]._id });
        //   if (userLogData.length === 0) {
        //     throw "Error in User Log Details";
        //   }
        //   if (user.lastLogin == todayDate) {
        //     // user.loginStreak = 1;
        //   }
        //   else if (user.lastLogin == yesterdayDate) {
        //     // user.loginStreak += 1;
        //     user.lastLogin = todayDate;
        //     userLogData[0].logDetails.push(user.lastLogin);
        //   }
        //   else {
        //     // user.loginStreak = 1;
        //     user.lastLogin = todayDate;
        //     userLogData[0].logDetails.push(user.lastLogin);
        //   }
        //   await userLogData[0].save();
        // }

        const result = await user.save();

        // console.log(users[0])
        // console.log(todayDate,"  ",yesterdayDate)
        // console.log("Result =>",result)
        return [token, result];
      }
    }
  }
  catch (err) {
    console.log(err)
    throw err;
  }
}


/**
 * 
 * @param {mongoose.Model} User
 * @returns a list of all users, can be empty
 */
// module.exports.list = async (User) => {
//   try {
//     let users = await User.find({}).exec();
//     if (!users) {
//       // res.status(400).json({status: false, error: 'the user cannot be found'})
//       throw 'the user cannot be found'
//     }
//     users = users.map(val => val.toObject());
//     return users;
//   } catch (err) {
//     throw err;
//   }
// }

/**
 * 
 * @param {mongoose.Model} User 
 * @param {String} userId 
 * @returns a user with the matching id, returns an error if user not found
 */
// module.exports.getById = async (User, userId) => {
//   try {
//     let users = await User.find({ _id: userId });
//     users = users.map(val => val.toObject());
//     if (users.length === 0) {
//       throw 'User not found!!';
//     }
//     else {
//       return users[0];
//     }
//   } catch (err) {
//     throw err;
//   }
// }

/**
 * 
 * @param {mongoose.Model} User 
 * @param {String} clientId 
 * @returns a user with the matching client id, error if user not found
 */
// module.exports.getByClientId = async (User, clientId) => {
//   try {
//     let users = await User.find({ _id: clientId }).exec();
//     users = users.map(val => val.toObject());
//     if (users.length === 0) {
//       throw 'User not found';
//     }
//     else {
//       return users[0];
//     }
//   } catch (err) {
//     throw err;
//   }
// }

// module.exports.getByEmail = async (User, userEmail) => {
//   try {
//     let users = await User.find({ email: userEmail }).exec();
//     users = users.map(val => val.toObject());
//     if (users.length === 0) {
//       throw 'User not found'
//     }
//     else {
//       return users[0];
//     }
//   } catch (err) {
//     throw 'User not found';
//   }
// }
/**
 * Update
 */

/**
 * 
 * @param {mongoose.Model} User 
 * @param {*} userData 
 * @returns updates the token of a user
 */
module.exports.addToken = async (User, userData) => {
  try {
    console.log(1)
    const user = await this.getById(User, userData.id);
    const newTokenVal = user.token += parseInt(userData.token);
    const updateData = await User.updateOne(
      { _id: userData.id },
      { $set: { token: newTokenVal, updatedAt: new Date() } }
    ).exec();
    return updateData;
  } catch (err) {
    console.log(err)
    throw 'Error updating user token';
  }
}

/**
 * 
 * @param {mongoose.Model} User 
 * @param {String} id 
 * @returns 'User enabled' message if successful, error if not
 */
module.exports.enable = async (User, userId) => {
  try {
    const userResult = await User.findById(userId);
    if (userResult.status) {
      throw "User already enabled !"
    }
    const data = await User.updateOne(
      { _id: userId },
      { $set: { status: true, updatedAt: new Date() } }
    ).exec();
    return data;
  } catch (err) {
    throw err;
  }
}

/**
 * Delete/Disable
 */

/**
 * 
 * @param {mongoose.Model} User 
 * @param {String} userId 
 * @returns 'User disabled' message if successful, error if not
 */
module.exports.disable = async (User, userId) => {
  try {
    const userResult = await User.findById(userId);
    if (userResult.status === false) {
      throw "User already disabled !"
    }

    const data = await User.updateOne(
      { _id: userId },
      { $set: { status: false, updatedAt: new Date() } }
    ).exec();
    return data;
  } catch (err) {
    throw err
  }
}

//TODO : FOR NOW JUST ADD THE FRIEND AND CHECK HE IS ALREADY ADDED OR NOT // Cannot add same friend
module.exports.addFriend = async (User, userData) => {
  try {
    // let users = await User.findById(userData.id).exec();
    let users = await User.findById(userData.id)
    const us = await User.find({ _id: userData.id, friends: userData.otherId });
    if (us.length != 0) {
      throw "Friend already added"
    }

    users.friends.push(userData.otherId);
    const data = await users.save();
    return data;
  } catch (err) {
    console.log(err)
    throw err;
  }
}

// Request Body 
// id, newaddress,newPostalCode

module.exports.changeAddress = async (User, userData) => {
  try {
    const data = await User.updateOne(
      { _id: userData.id },
      { $set: { address: userData.newAddress, postalCode: userData.newPostalCode, updatedAt: new Date() } }
    ).exec();
    return data
  } catch (err) {
    throw "Error updating user's address";
  }
}

module.exports.subtractToken = async (User, userData) => {
  try {
    const user = await this.getById(User, userData.id);
    if (user.token < parseInt(userData.token)) {
      throw 'Insufficient funds, please buy more token';
    }
    const newToken = user.token -= parseInt(userData.token);
    await User.updateOne(
      { _id: userData.id },
      { $set: { token: newToken, updatedAt: new Date() } }
    ).exec();
    return 'Token subtracted';
  } catch (err) {
    //console.log(err)
    throw err;
  }
}

module.exports.addGamesPlayed = async (User, userData) => {
  try {
    const user = await this.getById(User, userData.id);
    await User.updateOne(
      { _id: userData.id },
      { $set: { gamesplayed: user.gamesplayed += 1, updatedAt: new Date() } }
    ).exec();
    return '+1 Games Played'
  } catch (err) {
    return 'Error adding played games';
  }
}


module.exports.forgotPassword = async (User, Otp, userData) => {
  try {
    if (!userData.otp) {
      throw "Please enter an otp";
    }
    // We fetch the latest otp sent to the email
    const recentOtp = await Otp.find({}).sort({ createdAt: -1 });
    if (recentOtp.length == 0) {
      throw "Otp not found!"
    }
    else if (userData.otp !== recentOtp[0].otp) {
      throw "Otp entered is not valid";
    }
    if (!userData.password) {
      throw "Error, you must enter a new password";
    }
    if (userData.password !== userData.password2) {
      throw "Error, passwords do not match";
    }

    const hash = await bcrypt.hash(userData.password, 10);

    const forgotPasswordResult = await User.updateOne(
      { _id: userData.id },
      { $set: { password: hash, updatedAt: new Date() } }
    ).exec();

    return forgotPasswordResult;

  } catch (err) {
    throw err;
  }
}





