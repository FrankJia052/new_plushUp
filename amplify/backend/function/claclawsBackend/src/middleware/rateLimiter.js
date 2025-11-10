const rateLimit = require('express-rate-limit');
const requestIp=require("request-ip");
const Result = require('../helper/results')
const minutes = 1;
const time = minutes * 60 * 1000;
const MAX_REQUEST = 10;

const rateLimiter = rateLimit({
  windowMs: time,
  max: MAX_REQUEST,
  statusCode: 429,
  headers: true,
  handler: (req, res, next, options) => {
    const result = new Result()
    const msg = `ERROR: Our API has a limit of ${MAX_REQUEST} requests per ${minutes} minute(s), please try again in ${minutes} minute(s)`
    result.setMessage(msg, options.statusCode)
    return res.status(result.code).json(result)
  },
  keyGenerator:(req,res)=>{
        return req.cookies.deviceId || req.clientIp
      }
});

module.exports = { rateLimiter,requestIp };