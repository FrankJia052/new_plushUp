const consts = require('./consts')

// handle the err from mongoose
const mongooseErrorHandler = err => {
    let msg = undefined
    const errObj = err?.errors
    if(errObj) {        
        const errName = Object.keys(errObj)[0]
        const errType = errObj[errName]?.name
        if(errType === 'CastError') {
            msg = `Invalid ${errObj[errName]?.path} type!`
        } else {
            msg = errObj[errName]?.message
        }
    } else if (err?.code === 11000) {
        const key = Object.keys(err.keyValue)[0]
        msg = `${key}: ${err?.keyValue[key]} is exist`
    }
    return msg
}
class Result {
    constructor(msg = consts.ResultStr.OK, code = consts.HttpCode.E200, status = true) {
        this.msg = msg;
        this.code = code;
        this.status = status;
    }
    setMessage(msg, code = consts.HttpCode.E400, status = false) {
        this.msg = msg
        this.code = code
        this.status = status
    }
    setSuccessMessage(msg) {
        this.msg = msg
    }
    setData(data) {
        this.data = data
    }
    appendData(data) {
        this.data = Object.assign({}, this.data, data)
    }

    errorHandler(err, result, code = consts.HttpCode.E400) {
        // console.log("err check ===> ", err, typeof err, Object.getOwnPropertyNames(err))
        // console.log("err principle check ===> ", err.stack + "===" + err.message)

        if (typeof err === "string") {
            result.setMessage(err, code)
            return
        }
        if (typeof err === 'object' && err?.message && typeof err?.message === 'string') {

            if(err?.errors) {
                const name = Object.keys(err.errors)
                if(err?.errors[`${name[0]}`]?.message) {
                    result.setMessage(err.errors[`${name[0]}`].message, code)
                    return
                }
            }

            result.setMessage(err.message, code)
            return
        }
        if ((!err.code) || (typeof err.code !== "number" || err.code > 600)) {
            // mongoose db error handler
            const msg = mongooseErrorHandler(err)
            result.setMessage(msg?msg:"error", code)
            if (err && Object.keys(err).length > 0) {
                result.setData(err)
            }
        } else {
            result.setMessage(err.message, err.code)
            if (err.data && Object.keys(err.data).length > 0) {
                result.setData(err.data)
            } else {         
                delete result.data
            }
        }
    }
    setSuccessMessage(msg, code = consts.HttpCode.E200) {
        this.msg = msg
        this.code = code
        this.status = true
    }
}

module.exports = Result

