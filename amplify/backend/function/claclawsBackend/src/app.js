const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const {storeRawBody} = require('./middleware/storeRawBody')
const {databaseConnect} = require ("./config/database")
const routes = require('./routes')
const dotenv  =require("dotenv").config({
  path:"../../../../.env"
})
const Clog = require('./helper/appHelper')
const {middlewareErrorHandler} = require('./helper/midlewareErrorHandler')
const {MAX_UPLOAD_FILE_SIZE} = require('./config/upload')
const path = require('path');
const SERVER_PORT=process.env.HTTP_PORT
require("./schedule/monthlyReset")

// Env Check
if(!process.env.SEEDCODE) {
  Clog.bad('Start Server need a env SEEDCODE!')
  process.exit(1)
}

const app = express();
app.disable('x-powered-by')

// set view engine
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'testPage'))
// set static template dir
app.use(express.static(path.join(__dirname, 'testPage')))

//Middleware
app.use(storeRawBody)
app.use(express.json());
app.use(cors({
  // origin: ['http://localhost:3000', 'null' ],
  origin: function (origin, callback) {
    if(!origin || ['http://localhost:3000', 'null'].indexOf(origin) !== -1) {
      callback(null, true)
    } else {
      callback(null, origin)
    }    
  },
  methods:['GET','POST','PUT','DELETE','OPTIONS', 'PATCH'],
  credentials:true,
  allowedHeaders:['Origin','Content-Type','X-Auth-Token']
}));

app.use(cookieParser())

// set UUID for each device
app.use((req, res, next) => {
  // if there is no uuid cookie, create one
  if(!req.cookies.deviceId) {
    res.cookie('deviceId', require('uuid').v4(), {maxAge: 365 * 24 * 60 * 60 * 1000})
  }
  next()
})

app.use(express.urlencoded({ limit: `${MAX_UPLOAD_FILE_SIZE}mb`, extended: false }))

app.use("/v2/claclaws", routes)

app.use(middlewareErrorHandler)

databaseConnect()

app.listen(SERVER_PORT)

Clog.ok(`NODE_ENV is: ${process.env.NODE_ENV}.\n Express server has started on port ${SERVER_PORT}`)

module.exports = app;

