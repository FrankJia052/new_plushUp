const {UniqueNumberId} = require('unique-string-generator')
const consts = require("./consts")
const moment = require('moment')
const Counter = require('../schemas/CounterSchema')

/**
 * get s3 unique key
 * @param {String} fileName name of the file
 * @param {String} dir name of the folder, e.g. "public/prizes"
 * @returns {String} s3 key
 */
module.exports.getUniqueKeyForS3 = (fileName, dir='public') => {
    return `${dir}/${UniqueNumberId()}-${fileName}`
}

/**
 * check if passing a string number or not
 * @param {String} str a string number e.g. "123", "123a"
 * @returns {Boolean} true if it's a number, false if it's not
 */
module.exports.numberCheck = str => {
    return /^\d+$/.test(str)
}

/**
 * get uploaded file's URL from AWS S3
 * @param {String} bucket S3 Bucket
 * @param {String} region S3 Region
 * @param {String} key S3 Key
 * @returns {String} URL link to uploaded file from AWS S3
 */
module.exports.getS3ObjectURL = (bucket, region, key) => {
    return `https://${bucket}.s3.${region}.amazonaws.com/${key}`
}

/**
 * extract S3 info from URL
 * @param {String} url URL link to uploaded file from AWS S3
 * @returns {bucket: String, region: String, key: String} return S3 info 
 */
module.exports.extractS3InfoFromURL = url => {
    const pattern = /^https:\/\/(.+?)\.s3\.(.+?)\.amazonaws\.com\/(.+)$/;
    const match = url.match(pattern);

    if (match) {
        return {
            bucket: match[1],
            region: match[2],
            key: match[3]
        };
    } else {
        throw new Error('Invalid S3 URL format');
    }
}

// formate: August 02, 2023
// module.exports.getFormatedDate = (date) => {    
//     const dateFormat = 'en-US';
//     const dateOptions = { month: 'long', day: '2-digit', year: 'numeric' }
//     newDate = date.toLocaleDateString(dateFormat,dateOptions);
//     return newDate
// }

module.exports.getFileExtension = str => {
    return str.substring(str.lastIndexOf('.'))
}

module.exports.isImage = fileName => {
    let checkfiletype=true;
    switch(getFileExtension(fileName)){
        case '.jpg':
        case '.jpeg':
        case '.png':
        case '.tif':
        case 'tiff':
        case 'svg':
          break;
        default:checkfiletype=false;
      }
      return checkfiletype
    //   throw 'Invalid File Type: Allowed Values are jpeg,jpg,tif,tiff,jpeg,svg';
}

module.exports.getAvatar = seed => {
    return `https://api.dicebear.com/6.x/initials/svg?backgroundType=gradientLinear,solid&seed=${seed}`
}

module.exports.getFormatedDate = date => {
    return moment(date).format('YYYY-MM-DD')
}

// help increase id for schemas
module.exports.getNextSequenceValue = async (sequenceName) => {
    let counter = await Counter.findOneAndUpdate(
        {_id: sequenceName},
        {$inc: {sequence_value: 1}},
        {new: true, upsert: true}
    )
    return counter.sequence_value
}

/**
 * get ramdom return
 * @param {Number} bigChanceReturn 
 * @param {Number} middleChanceReturn 
 * @param {Number} lowChanceReturn 
 * @param {Number} bigChance 0 - 100
 * @param {Number} middleChance 0 - 100
 * @param {Number} smallChance 0 - 100
 */
module.exports.getRamdomValue = (bigChanceReturn, middleChanceReturn, lowChanceReturn, bigChance, middleChance, smallChance) => {
    if(!bigChanceReturn || !middleChanceReturn || !lowChanceReturn || !bigChance || !middleChance || !smallChance) {
        throw 'missing parameters for get ramdom value'
    }
    if(bigChance + middleChance + smallChance !== 100) {
        throw 'total chance should be 100'
    }
    if(bigChance < middleChance || bigChance < smallChance) {
        throw 'big chance should be the biggest'
    }
    if(middleChance < smallChance) {
        throw 'small chance should be the smallest'
    }
    const randomNum = Math.random() * 100
    if(randomNum <= bigChance) {
        return bigChanceReturn
    } else if (randomNum <= bigChance + middleChance) {
        return middleChanceReturn
    } else {
        return lowChanceReturn
    }
}

  
  

// module.exports = {
//     // getS3Params,
//     getAvatar,
//     getFormatedDate,   
//     numberCheck, 
//     getUniqueKeyForS3,
//     getS3ObjectURL,
// }