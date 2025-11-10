const Result=require("./helper/results")
const services = require("./model/services")
const { HttpCode } = require("./helper/consts");

// Auth Middleware
module.exports.checkPermissions = requiredPermissions => {
  return async (req, res, next) => {
    const result = new Result()
    try {
      const user = services.userTokenCheck(req, result)

      if(user.user.roleName === requiredPermissions) {
        next()
      } else {
        result.setMessage("No Permission", HttpCode.E401)
        throw result
      }
    } catch (err) {
      result.errorHandler(err, result)
      res.status(result.code).send(result)
    }
  }
}
