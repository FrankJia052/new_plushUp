
const multer = require('multer')
const Result = require('./results')
const consts = require('./consts')

// Unified error handling middleware
module.exports.middlewareErrorHandler = (err, req, res, next) => {
    const result = new Result()
    if(err instanceof multer.MulterError) {
        if(err.code === 'LIMIT_FILE_SIZE') {
            result.setMessage('Uploaded file size is too large.')
            return res.status(result.code).send(result)
        }
        result.errorHandler(err, result, consts.HttpCode.E500)
        return res.status(result.code).send(result)
    } else if (err && err.type === 'entity.too.large') {
        // This error is from express.urlencoded middleware when the payload is too large
        result.setMessage('Payload size is too large.')
        return res.status(result.code).send(result)
    } else if (err) {
        result.errorHandler(err, result, consts.HttpCode.E500)
        return res.status(result.code).send(result)
    }
    next()
}