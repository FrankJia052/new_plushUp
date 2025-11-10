const mongoose = require('mongoose')
const constants = require('../helper/consts')
const dotenv  =require("dotenv").config()
const CLog = require('../helper/appHelper')

// connect to MongoDB Database
const dbUser = process.env.MONGODB_USER
const dbPwd = process.env.MONGODB_PWD
const url = `${constants.URL.mongodbPrefix}${dbUser}:${dbPwd}@${constants.URL.mongodbServer}`

module.exports.databaseConnect = () => {
  if(!dbUser || !dbPwd) {
    CLog.bad("Missing DB Config env")
    process.exit(1)
  }
    mongoose.connect(url, {
        useNewUrlParser: true,
        useUnifiedTopology: true
      })
      .then(() => {
        CLog.ok('Connected to MongoDB')
      })
      .catch(err => {
        CLog.bad('Error connecting to MongoDB', err)
        process.exit(1)
      })
}