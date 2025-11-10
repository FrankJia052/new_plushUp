const services = require("../model/services")
const Result = require('../helper/results')
const Prize = require("../schemas/prizeSchema");
const Category = require("../schemas/categorySchema")
const utils = require("../helper/utils")
const consts = require('../helper/consts')
// Admin can Create Prize
let region = consts.S3.regin.CA_CENTRAL_1
let bucket = consts.S3.bucket.prizeBucket
const storeDir = 'public/prizes'

module.exports.createPrize = async (req, res) => {
  const result = new Result()
  const {prizeName, description, value, category} = req.body
  let key = undefined

  if(!req.file) {
    result.setMessage("Create Prize: image required")
    return res.status(result.code).json(result)
  }

  try {     
      // upload image to s3
      key = utils.getUniqueKeyForS3(req.file.originalname, storeDir)
      const type = req.file.mimetype
      const file = req.file.buffer      
      await services.uploadFileToS3(bucket, key, file, type)
      const uploadedFile = utils.getS3ObjectURL(bucket, region, key)

      // insert prize data
      const newPrize = new Prize({
        prizeName,
        image: uploadedFile,
        description: description || null,
        value: value,
        category: category,
      })
      if(newPrize.category==null) throw 'Category should of type specified or created by Admin in Category Table'
      const data = await newPrize.save()

      result.setSuccessMessage("prize created")
      result.setData(data)
      return res.status(result.code).json(result)
  } catch (err) {
    // delete uploaded file if err occur
    if(key) {
      await services.deleteFileFromS3(bucket, key)
    }    
    result.errorHandler(err, result)
    return res.status(result.code).send(result)
  }
};

// Admin can Delete Prize

module.exports.deletePrize = async (req, res) => {
  const result = new Result()
  const {id} = req.params
  if(!id) {
    result.setMessage("DeletePrize: id is missing")
    return res.status(result.code).json(result)
  }

  try {
    // find the data need to be deleted
    const deleteData = await Prize.findById(id)
    if(!deleteData) {
      result.setMessage("DeletePrize: id is invalid")
      return res.status(result.code).json(result)
    }

    // delete image from s3
    const s3Params = utils.extractS3InfoFromURL(deleteData.image)
    await services.deleteFileFromS3(s3Params.bucket, s3Params.key)

    // delete from db
    const deletedData = await deleteData.deleteOne()

    result.setData(deletedData)
    result.setSuccessMessage("prize Deleted")
    return res.status(result.code).json(result)
  } catch (err) {
    result.errorHandler(err, result)
    return res.status(result.code).json(result)
  }
};

// get prize by category
const numOfPrizePerCategory = 6
module.exports.getPrizeByCategory = async (req, res) => {
  const result = new Result()
  try {
    const pipeline = [
      {
        $match: {type: 'prize'}
      },
      {
        $lookup: {
          from: 'prizes',
          // localField: '_id',
          // foreignField: 'category',
          let: { categoryId: '$_id' },
          pipeline: [
            {
              $match: {
                $expr: {
                  $eq: ['$category', '$$categoryId']
                }
              }
            },
            {
              $sort: { createdAt: -1 }  // Sorting prizes by createdAt in descending order
            }
          ],   
          as: 'prizes'
        }
      },
      {
        $addFields: {
          prizes: {
            $slice: ['$prizes', numOfPrizePerCategory]
          }
        }
      },
      {
        $match: {
          prizes: {
            $gt: []
          }
        }
      },
      {
        $project: {
          _id: 0,
          category: '$name',
          prizes: 1
        }
      }
    ]  
    const data = await Category.aggregate(pipeline)
    
    result.setSuccessMessage("Get prizes by category successfully")
    result.setData(data)
    return res.status(result.code).json(result)
  } catch (err) {
    result.errorHandler(err, result)    
    return res.status(result.code).json(result)
  }
}

// Admin can View All Prize

module.exports.viewAllPrize = async (req, res) => {
  const result = new Result()
  let {pageSize, currentPage, searchKey} = req.query
  if(((pageSize && currentPage) && (!utils.numberCheck(pageSize) || !utils.numberCheck(currentPage))) || ((pageSize && !currentPage) || (!pageSize && currentPage))) {
    result.setMessage('invalid page type!')
    return res.status(result.code).json(result)
  }
  pageSize = +pageSize
  currentPage = +currentPage
  searchKey = searchKey?.trim()
  const skipAmount = (currentPage - 1) * pageSize
  try {
    let matchStage = {}
    let pagination = []
    if(searchKey) {
      matchStage.$match = {
        $or: [
          {prizeName: {$regex: searchKey, $options: 'i'}},
          {description: {$regex: searchKey, $options: 'i'}},
          {value: {$regex: searchKey, $options: 'i'}},
        ]
      }
    }
    if(pageSize && currentPage) {
      pagination = [
        {
          $skip: skipAmount
        },
        {
          $limit: pageSize
        }
      ]
    }
    let pipeline = [
      {
        $lookup: {
          from: 'categories',
          localField: 'category',
          foreignField: '_id',
          as: 'category'
        }
      },
      {
        $sort: {createdAt: -1}
      },
      {
        $unwind: {
          path: '$category',
          preserveNullAndEmptyArrays: true
        }
      }
    ]
    if(matchStage.$match) {
      pipeline.unshift({...matchStage})
    }
    if(pagination.length > 0) {
      pipeline = pipeline.concat(pagination)
    }

    let [prizes, totalData] = await Promise.all([
      Prize.aggregate(pipeline),
      Prize.aggregate([{$match: {...matchStage.$match}}, {$count: 'count'}])
    ])
    totalData = totalData[0]?.count

    // if(!totalData) {
    //   throw 'No result found!'
    // }

    const totalPage = Math.ceil(totalData / pageSize)

    // if(currentPage > totalPage || currentPage < 1) {
    //   throw 'Current page is out of range!'
    // }

    if(searchKey) {
      result.appendData({searchKey})
    }
    if(totalData) {
      result.appendData({totalData})
    }
    if(pageSize && currentPage) {
      result.appendData({totalPage, currentPage, pageSize})
    }
    result.appendData({prizes})
    result.setSuccessMessage("prizes List")
    return res.status(result.code).json(result)
  } catch (err) {
    console.log(err)
    result.errorHandler(err, result)
    return res.status(result.code).json(result)
  }
};

// Admin can View Prize by Id

module.exports.viewPrize = async (req, res) => {
  const result = new Result()
  const {id} = req.params
  if(!id) {
    result.setMessage("List Prizes: id is missing")
    return res.status(result.code).json(result)
  }
  try {
    const onePrize = await Prize.findById(id).populate('category')

    if(!onePrize) {
      result.setMessage("List Prizes: id is invalid!")
      return res.status(result.code).json(result)
    }
    result.setData(onePrize)
    result.setSuccessMessage("prize view")
    return res.status(result.code).json(result)
  } catch (err) {
    result.errorHandler(err, result)
    return res.status(result.code).json(result)
  }
};

module.exports.update = async (req, res) => {
  const result = new Result()
  let uploadParams = undefined
  let uploadedImage = undefined
  let key = undefined
  const body = req?.file?.buffer
  const {id, prizeName, value, description, category} = req.body

  if(!id) {
    result.setMessage("Update Prize: id is missing")
    return res.status(result.code).json(result)
  }
  if(value && !utils.numberCheck(value)) {
    result.setMessage("Update Prize: value must be a number")
    return res.status(result.code).json(result)
  }
  try {
    const oldPrize = await Prize.findById(id)
    if(!oldPrize) {
      result.setMessage("Update Prize: id is Invalid")
      return res.status(result.code).json(result)
    }
    if (body) {
      // upload image to s3
      key = utils.getUniqueKeyForS3(req.file.originalname, storeDir)
      const type = req.file.mimetype
      await services.uploadFileToS3(bucket, key, body, type)
      uploadedImage = utils.getS3ObjectURL(bucket, region, key)

      // delete old img from S3
      const oldFile = utils.extractS3InfoFromURL(oldPrize.image)
      await services.deleteFileFromS3(oldFile.bucket, oldFile.key)
    }

    // update prize
    oldPrize.prizeName = prizeName ?? oldPrize.prizeName
    oldPrize.image = uploadedImage ?? oldPrize.image
    oldPrize.value = value ?? oldPrize.value
    oldPrize.description = description ?? oldPrize.description
    oldPrize.category = category ?? oldPrize.category

    const updateDetails = await oldPrize.save()

    result.setData(updateDetails)
    res.status(result.code).send(result)      
  } catch (err) {
    if(key) {
      await services.deleteFileFromS3(bucket, key)
    }
    console.log(err)
    result.errorHandler(err, result)
    res.status(result.code).send(result)
  }
};

module.exports.getAllPrizeByCategory=async(req,res)=>{
  const result=new Result();
  try{
    const {id}=req.params;
    const prizeByCategory=await Prize.find({category:id}).sort({createdAt: -1});
    console.log(prizeByCategory)
    if(!prizeByCategory){
      throw `ERROR: Server could not find Id in our category`;
    }
    result.setMessage(`successfully retrieved`, 200, true);
    result.setData(prizeByCategory);
    res.status(result.code).json(result);
  }
  catch(err){
    result.errorHandler(err, result);
    res.status(result.code).json(result);
  }
}

// module.exports.getByCategory = async (req, res) => {
//   const resultt = new Result();

//   const promises = [];
//   const categories = await Category.find({});
//   //console.log(categories)
//   categories.map(e => {
//     promises.push(findPrizeByCategoryName(e.name));
//   })
  
//   return Promise.all(promises)
//   .then(results => {
//     const result = Object.assign({}, ...results);
//     console.log(result["Rabbit"]);
//     resultt.setData(result);
//     resultt.setMessage("List of prizes with category", 200, true);
//     res.status(resultt.code).json(resultt);
//   })
//   .catch((err) => {
//     resultt.errorHandler(err, resultt);
//     res.status(resultt.code).json(resultt);
//   })
// }

/**
 * 
 * @param {string} name 
 */
// const findPrizeByCategoryName = async (name) => {
//   try {
//     const category = await Category.find({name: name});
//     const prize = await Prize.find({category: category[0]._id}).limit(6);
//     let result = {};
//     result[name] = prize;
//     return result;
//   } catch (err) {
//     throw err;
//   }
// }