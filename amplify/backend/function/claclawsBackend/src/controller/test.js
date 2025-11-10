const Result = require('../helper/results')
const consts = require('../helper/consts')
const {S3Instance} = require('../config/awsConfig')
const utils = require('../helper/utils')
const ejs= require('ejs')
const path = require('path')

module.exports.s3List = async (req, res) => {
    const result = new Result()
    
    try {


    } catch (err) {
        console.log(err)
    }
}

module.exports.uploadImageToS3 = async (req, res) => {
    const file = req?.file

    // console.log("file check ===> ", file)

    try {
        const s3 = S3Instance()

        const params = utils.getS3Params('frankdemo', 'secret/test04', 'image/jpeg', file.buffer)
    
        const details = await s3.upload(params).promise()

        console.log("details check ===> ", details)

        return res.status(200).json("upload success")
    } catch(err) {
        console.log(err)
    }
}

module.exports.loginPage = (req, res) => {
    res.render('login/login.ejs')
}