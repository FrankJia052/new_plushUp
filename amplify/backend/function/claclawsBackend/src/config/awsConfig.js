const {S3Client} = require("@aws-sdk/client-s3");
const { SESClient } = require("@aws-sdk/client-ses");
const consts = require('../helper/consts')

const accessKeyId = process.env.S3_ACCESS_KEY_ID
const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY

//* set s3 client
module.exports.s3Client = () => { 
    return new S3Client({
        region: consts.S3.regin.CA_CENTRAL_1,      
        credentials: {
            accessKeyId,
            secretAccessKey
        }
    })
}


//* set ses client
module.exports.sesClient = () => { 
    return new SESClient({
        region: consts.S3.regin.CA_CENTRAL_1,      
        credentials: {
            accessKeyId,
            secretAccessKey
        }
    })
}
