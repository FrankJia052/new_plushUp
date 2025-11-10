const Inventory = require('../schemas/inventorySchema');
const Prize = require('../schemas/prizeSchema')
const User = require('../schemas/userSchema')
const Category = require('../schemas/categorySchema')
const Result=require("../helper/results");
const mongoose = require("mongoose")

module.exports.list = async (req, res) => {
  const resultformat = new Result();
  try{
    const inventories = await Inventory.find({});
    resultformat.setSuccessMessage("List of all Inventories")
    resultformat.setData(inventories);
    res.status(resultformat.code).json(resultformat);
  }catch(err){
    resultformat.errorHandler(err,resultformat);
    
    res.status(resultformat.code).json(resultformat)
  }
}

module.exports.getById = async (req, res) => {
  const resultformat = new Result();
  try{
    const inventory = Inventory.findById(req.params.id);
    resultformat.setSuccessMessage("Details of  Inventory")
    resultformat.setData(inventory);
    res.status(resultformat.code).json(resultformat);
  }catch(err){
    resultformat.errorHandler(err,resultformat);
    res.status(resultformat.code).json(resultformat)
  }
}

// get user's inventory
module.exports.getInventoryForUser = async (req, res) => {
  const result = new Result()
  const { userId } = req.params
  const {category} = req.query
  let inventory = undefined
  let categoryId = undefined
  try {
    if(category) {
      const foundCategory = await Category.findOne({name: category}).lean()
      if(!foundCategory) {
        result.setMessage('Invalid category')
        return res.status(result.code).json(result)
      }
      categoryId = foundCategory._id
    }
    inventory = await Inventory.findOne({user: userId}).populate({
      path: 'prizes',
      model: 'Prize',
      match: categoryId? {category: categoryId} : {},
      populate: {
        path: 'category',
        model: 'Category'
      }
    }).sort({createdAt: -1})


    result.setData(inventory)
    return res.status(result.code).json(result)
  } catch (err) {
    console.log(err)
    result.errorHandler(err, result)
    return res.status(result.code).json(result)
  }
}

// add item into user's inventory
module.exports.addItem = async (userId, itemId) => {
  const itemArray = Array.isArray(itemId)? itemId: [itemId]

  const [user, count] = await Promise.all([
    User.findById(userId).populate('inventory'),
    Prize.countDocuments({_id: {$in: itemArray}})
  ])

  if(!user) {
    throw 'invalid user id'
  }
  if(count !== itemArray.length) {
    throw 'some prize ids do not exist in the database'
  }

  // add item into user's inventory
  user.inventory.prizes = [...new Set([...itemArray, ...user.inventory.prizes])]
  await user.inventory.save()

  // update prizes
}

module.exports.testAddItem = async (req, res) => {
  const result = new Result();
  const {userId, prizeId} = req.body
  try {
    await this.addItem(userId, prizeId)
    result.setSuccessMessage("item(s) has been add into the inventory successfully")
    return res.status(result.code).json(result)
  } catch (err) {
    console.log(err)
    result.errorHandler(err, result)
    return res.status(result.code).json(result)
  }
}

module.exports.testCleanInventory = async (req, res) => {
  const result = new Result()
  try{
    // get all the user's Id
    const userIds = await User.find({}, '_id')
    const idsArray = userIds.map(user => user._id)

    // delete the record
    await Inventory.deleteMany({user: {$nin: idsArray}})
    result.setSuccessMessage('clean the inventory successfully')
    return res.status(result.code).json(result)
  } catch(err) {
    console.log(err)
    result.errorHandler(err, result)
    return res.status(result.code).json(result)
  }
}