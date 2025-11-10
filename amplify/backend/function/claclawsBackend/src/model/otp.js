// const mongoose = require("mongoose");
// const otpSchema = require("../schemas/otpSchema");
// const mailSender = require("../config/mailSender");
// const {otpTemplate}=require("../templates/emailVerificationTemplate")
// const services = require("../model/services")
// const otpGenerator = require("otp-generator")
// const common = require("../model/common")



// module.exports.sendEmailVerification = async (email, otp) => {
//     try {
//         const mailResponse = await mailSender(
//             email,
//             "Verification Email from ClaClaws ",
//             otpTemplate(otp)
//         )
//     } catch (error) {
//         // Do not known reason 
//         throw error;
//     }
// }
// let cached = null;

// module.exports.initialize = async (resultformat) => {
//     try {     
//         const otpModel = await services.initialize('OTP', otpSchema, resultformat, async (data) => {
//             await this.sendEmailVerification(data.email, data.otp)
//             console.log("Otp Send")
//           })
//         return otpModel;
//     } catch (err) {
//         console.log("Error in Initializing the Otp model 💥")
//         throw err;
//     }
// }

// generate unique otp
// module.exports.generateUnique = async (otpModel) => {
//     let otp = otpGenerator.generate(6, {
//         upperCaseAlphabets:false,
//         specialChars:false,
//         lowerCaseAlphabets:false
//     })

//     let result = await otpModel.findOne({otp: otp})
//     while(result) {
//         otp = otpGenerator.generate(6, {
//             upperCaseAlphabets: false,
//             specialChars: false,
//         })
//         result = await otpModel.findOne({otp: otp})
//     }
//     return otp
// }

// otp varification
// module.exports.otpVarification = async (userData, result) => {
//     if(userData.otp==null || userData.otp==""){
//         throw 'Otp not entered'
//     }
//     try {
//         let recentOtp = await common.findManyByObj('OTP', otpSchema, {email: userData.email}, result, {createdAt: -1}) 
//         if(recentOtp.length === 0) {
//             throw "Otp not Found!"
//         }
//         if(userData.otp !== recentOtp[0].otp) {
//             throw "Otp entered is not valid"
//         }
//     } catch(err) {
//         console.log("err in otp varification check ===> ", err)
//         throw err
//     }
// }

