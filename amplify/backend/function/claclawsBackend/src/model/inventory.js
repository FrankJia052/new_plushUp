const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const inventorySchema = require('../schemas/inventorySchema');

let cachedInventory = null;
/**
 * 
 * @returns compiles a schema into a model, use this to access the database
 */
module.exports.initialize = async () => {
  if(cachedInventory){
    return cachedInventory;
  }

  const db = await mongoose.connect("mongodb+srv://claclaws:dmsolvingclaclaws@clawclaws-beta.m04xbln.mongodb.net/Claclaws");

  const Inventory = db.model('Inventory', inventorySchema);

  cachedInventory = Inventory;

  return Inventory;
}


/**
 * 
 * @param {mongoose.Model} Inventory 
 * @param {String} userId 
 * @returns Creates a single inventory in the database
 */
module.exports.create = async (Inventory, userId) => {
  try{
    const newInventory = new Inventory({
      user: userId
    })
    await newInventory.save();
  
    return `Inventory for user ${userId} has been created`;
  }catch(err){
    throw err;
  }
}

/**
 * 
 * @param {mongoose.Model} Inventory 
 * @returns An array of inventories, empty array if empty
 */
module.exports.list = async (Inventory) => {
  try{
    let inventories = await Inventory.find({}).exec();
    //Convert list of documents to valid javaScript Object
    inventories = inventories.map(val => val.toObject());
    return inventories;
  }catch(err){
    throw err;
  }
}

/**
 * 
 * @param {mongoose.Model} Inventory 
 * @param {String} id 
 * @returns The user with the matching id
 */
module.exports.getById = async (Inventory, id) => {
  try{
    let inventories = await Inventory.find({user:id}).exec();
    //Convert list of documents to valid javaScript Object
    inventories = inventories.map(val => val.toObject());
    if(inventories.length === 0){
      throw 'Inventory not found';
    }
    return inventories[0];
  }
  catch(err){
    throw err;
  }
}

/**
 * 
 * @param {mongoose.Model} Inventory 
 * @param {String} userId 
 * @returns 
 */


module.exports.addItem = async (Inventory, data) => {
  try{
    let inventories = await Inventory.find({ _id: data.id }).exec();
    //Convert list of documents to valid javaScript Object
    inventories = inventories.map(val => val.toObject());
    if(inventories.length === 0){
      throw 'inventory not found';
    }
    inventories[0].items.push(data.pizeId);
    await Inventory.updateOne(
      { _id: data },
      { $set: { items: inventories[0].items } }
    )
    return 'Item added';
  }catch(err){
    throw 'Error adding item';
  }
}