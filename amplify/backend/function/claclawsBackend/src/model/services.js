const dotenv = require('dotenv').config()
const consts = require("../helper/consts")
// const AWS = require("aws-sdk");
const jwtToken = require("jsonwebtoken")
const Otp = require("../schemas/otpSchema")
const otpGenerator = require("otp-generator")
const mailSender = require("../config/mailSender");
const {otpTemplate} = require("../templates/emailVerificationTemplate")
const CLog = require('../helper/appHelper')
const {PutObjectCommand, DeleteObjectCommand} = require('@aws-sdk/client-s3')
const {s3Client} = require('../config/awsConfig')
const sendOtpEmail = require('../config/sendOtpEmail')
const sendForgetPasswordEmail = require('../config/sendForgotPasswordEmail')
// const fs = require("fs")
// const {Readable} = require('stream')

let cached = {}

const s3 = s3Client()

module.exports.uploadFileToS3 = async (Bucket, Key, Body, ContentType) => {
    try {
        if(!Bucket || !Key || !Body || !ContentType) {
            throw 'Upload File: missing params'
        }
        const params = {
            Bucket,
            Key,
            Body,
            ContentType
        }
        const command = new PutObjectCommand(params)
        const response = await s3.send(command)
        CLog.ok("Image uploaded successfully")
    } catch (err) {
        CLog.bad("File uploading Failed: ", err)        


    }
}

module.exports.deleteFileFromS3 = async (Bucket, Key) => {
    const params = {Bucket, Key}
    try {
        const data = await s3.send(new DeleteObjectCommand(params))
        CLog.ok("Success, file deleted")
    } catch (err) {
        CLog.bad("Error Delete File: ", err)
    }
}

// module.exports.deleteFileFromS3 = async (deleteParams) => {
//     const {bucketName, fileKey} = deleteParams

//     const config = {
//         Bucket: bucketName,
//         Key: fileKey,
//     }

//     try {
//         const data = await s3.deleteObject(config).promise()
//         console.log('S3 Delete successful', data)
//         return data
//     } catch (err) {
//         console.error('S3 Error Delete: ', err)
//         throw err
//     }
// }

module.exports.generateUniqueOtp = async () => {
    let otp = otpGenerator.generate(6, {
        upperCaseAlphabets:false,
        specialChars:false,
        lowerCaseAlphabets:false
    })
    try {
        let otpFind = await Otp.findOne({otp: otp})
        while(otpFind) {
            otp = otpGenerator.generate(6, {
                upperCaseAlphabets: false,
                specialChars: false,
            })
            otpFind = await Otp.findOne({otp: otp})
        }
        return otp
    } catch (err) {
        throw err
    }
}


//* Sending OTP
module.exports.sendEmailVerification = async (
    receiverEmail, otp
    ) => {
    try {
        const mailResponse = await sendOtpEmail(
            receiverEmail,otp
          
            // "Verification Email from ClaClaws",
            // otpTemplate(otp)
        )
    } catch (error) {
        // Do not known reason 
        throw error;
    }
};


//* Sending Reset Password Link
module.exports.sendResetPasswordEmail = async (
    receiverEmail, url
    ) => {
    try {
        const mailResponse = await sendForgetPasswordEmail(
            receiverEmail,url
          
            // "Verification Email from ClaClaws",
            // otpTemplate(otp)
        )
    } catch (error) {
        // Do not known reason 
        throw error;
    }
};

// send email service
module.exports.sendEmail = async (options) => {
    const {email, title, body} = options
    try {
        const mailResponse = await mailSender(
            email,
            title,
            body,
        )
    } catch (error) {
        // Do not known reason 
        throw error;
    }
};

// otp varification
module.exports.otpVarification = async (userData, result) => {
    if(userData.otp==null || userData.otp==""){
        throw 'Otp not entered'
    }
    try {
        const recentOtp = await Otp.findOne({email: userData.email}).sort({createAt: -1})
        if(!recentOtp) {
            throw "Otp not Found!"
        }
        if(userData.otp !== recentOtp.otp) {
            throw "Otp entered is not valid"
        }
    } catch(err) {
        console.log("err in otp varification check ===> ", err)
        throw err
    }
}

// userTokenCheck get the token and return the user data
module.exports.userTokenCheck = (req, result) => {
    const token = req.cookies.jwtcookietoken || req.header("Authorization")?.replace("Bearer ", "");
    // Test use, not get token from cookies
    // const token = req.header("Authorization")?.replace("Bearer ", "");  
    if(!token){
        result.setMessage("Token is Missing", consts.HttpCode.E401)
        throw result
    }
    try {
        const decode = jwtToken.verify(token, process.env.JWT_TOKEN)
        return decode
    } catch (err) {
        result.setMessage("Unexpected token", consts.HttpCode.E401)
        throw result
    }
  }
