const mongoose = require('mongoose');
const orderSchema = require('../schemas/orderSchema');
const bundleSchema = require('../schemas/bundleSchema');
const userSchema = require('../schemas/userSchema');



let cachedOrder = null;

module.exports.initialize = async () => {
  if(cachedOrder){
    return cachedOrder;
  }

  const db = await mongoose.connect('mongodb+srv://claclaws:dmsolvingclaclaws@clawclaws-beta.m04xbln.mongodb.net/Claclaws');

  const Order = db.model('Order', orderSchema);

  cachedBundle = Order;

  return Order;
}


let cachedBundle = null;

module.exports.initialize = async () => {
  if(cachedBundle){
    return cachedBundle;
  }

  const db = await mongoose.connect('mongodb+srv://claclaws:dmsolvingclaclaws@clawclaws-beta.m04xbln.mongodb.net/Claclaws');

  const Bundle = db.model('Bundle', bundleSchema);

  cachedBundle = Bundle;

  return Bundle;
}



let cachedUser = null;

module.exports.initialize = async () => {
  if(cachedUser){
    return cachedUser;
  }

  const db = await mongoose.connect('mongodb+srv://claclaws:dmsolvingclaclaws@clawclaws-beta.m04xbln.mongodb.net/Claclaws');

  const User = db.model('User', userSchema);

  cachedUser = User;

  return User;
}


module.exports.create = async (Order, data) => {

    const {totalPrice, orderQuantity, shippingAddress, userId, bundleId} = data


    let user = await User.find({_id: userId}).exec();
    users = users.map(val => val.toObject());

    let bundle = await Bundle.find({_id: bundleId}).exec();
    bundles = bundles.map(val => val.toObject());


    if(users.length === 0 || bundles.length === 0){
        throw 'invalid user id'
    }else{
        try{
    let newOrder = new Order({
      totalPrice,
      orderQuantity,
      shippingAddress,
      user: userId,
      bundle: bundleId
    })

    await newOrder.save()

    }catch(e){

    }


    }

    







try{

    await newBundle.save();
    return 'Bundle created';
  }catch(err){
    if(err.code === 11000){
      throw 'Bundle name already exists!'
    }
    else{
      throw 'Error creating bundle';
    }
  }
}

module.exports.list = async (Bundle) => {
  try{
    let bundles = await Bundle.find({}).exec();
    bundles = bundles.map(val => val.toObject());
    return bundles;
  }catch(err){
    throw 'Error retrieving list of bundles';
  }
}

module.exports.getById = async (Bundle, id) => {
  try{
    let bundles = await Bundle.find({}).exec();
    bundles = bundles.map(val => val.toObject());
    if(bundles.length === 0) throw new Error('Bundle not found');
    return bundles[0];
  }catch(err){
    throw err;
  }
}

module.exports.updatePrice = async (Bundle, data) => {
  try{
    await Bundle.updateOne(
      { _id: data.id },
      { $set: { token: data.token, updatedAt: new Date() } }
    ).exec();
    return 'Price updated';
  }catch(err){
    throw 'Error updating price';
  }
}