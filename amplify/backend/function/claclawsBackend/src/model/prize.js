// Package requires
// const mongoose=require("mongoose");
const services = require('./services')

// Custom requires
const prizeSchema=require("../schemas/prizeSchema");

let cachedPrize=null;


/**
 * With this function we create connection to the database and we create model for the schema
 * This function returns us the model for which we want to communicate
 * @returns compiles a schema into a model, use this to access the database
 */

// module.exports.initialize= async(result)=>{
// try{
//     // The model is cached we dont run the connection string
//     // again , we just get the model
//     if(cachedPrize){
//         return cachedPrize;
//     }
    
//     const db = await services.mongodbConnection()

//     const Prize=db.model('Prize',prizeSchema)
    
//     // We are Caching the prize model once the model is created and connection is established
//     cachedPrize=Prize;
//     return Prize;
// }
// catch(error){
//     // return error;
//     result.setMessage("Error in Initialize the Prize model 💥")
//     result.setData(error)
//     throw(result)
// }

// }


// Method to create a Prize by Admin

// In the controller you create get the model and request body
// then to perform operation in the database you pass that value to this function
// Then this function takes care of handling the communication with the database

// /**
//  * 
//  * @param {mongoose.Model} Prize
//  * @param {*} prizeData 
//  * @returns a resolved promise if creating a new user is successful, reject if something is wrong when signing up
//  */

// module.exports.createPrize=async (Prize,prizeData, result)=>{
//     // Prize name is Compulsory
//     if(typeof prizeData.prizeName !== "string"){
//         result.setMessage('prize name fomat error for creating string')
//         throw result
//     }
    
//     if(prizeData.prizeName==="" || prizeData.prizeName===null){
//         console.log('prizeName check ===> ', prizeData.prizeName)
//         result.setMessage('prize name required for creating string')
//         throw result
//     }
    
//     else{
//         // We perform the Database communication logic
//         try{
//            const newPrize=await Prize.create({
//                 prizeName:prizeData.prizeName,
//                  image: prizeData.image
//             })

//             return newPrize;

//         }catch(err){
//             result.setMessage('error: creating prize')
//             result.setData(err)
//             throw result;
//         }
//     }

// }


/**
 * 
 * @param {mongoose.Model} Prize
 * @param {id} prizeId
 */

// module.exports.deletePrize=async (Prize,id, result)=>{
//     try{
//         const deleteData= await Prize.findByIdAndDelete(id);
//         // console.log("deleteData check ==> ", deleteData)
//         if(!deleteData) {
//             result.setMessage("Delete: ID not find")
//             throw result
//         }
//         return deleteData
//     }catch(err){        
//         throw err
//     }

// }

// View all Prizes

/**
 * 
 * @param {mongoose.Model} Prize
 */

// module.exports.viewAllPrize=async (Prize)=>{
//     try{
//         const data=await Prize.find();
//         return data;
//     }catch(err){
//         throw err;
//     }
// }

// View Single Prize

/**
 * 
 * @param {mongoose.Model} Prize
 */

// module.exports.viewPrize=async (Prize,id, result)=>{
//     try{
//         const data=await Prize.findById(id);
//         if(!data) {
//             result.setMessage("view: id not exist")
//             throw result
//         }
//         return data;
//     }catch(err){
//         throw err;
//     }
// }

//update prize name and/or image
/**
 * 
 * @param {mongoose.Model} Prize 
 * @param {*} data prizeName / image
 * @returns update result
 */
// module.exports.update = async (Prize, data, result) => {

//     try{
//         //get Old values
//         const prize = await Prize.findById(data.id);
//         if(!prize) {
//             result.setMessage("update prize: invalid id or id missing")
//             throw result
//         }

//         if(!data.prizeName && !data.image) {
//             result.setMessage("update prize: missing body")
//             throw result
//         }

//         const res = await Prize.updateOne(
//             { _id: data.id },
//             { $set: { prizeName: data.prizeName ? data.prizeName : prize.prizeName, 
//                        image: data.image ? data.image : prize.image, updatedAt: new Date() } }
//         ).exec();
//         return res;
//     }catch(err){
//         throw err;
//     }
// }

//Update the inventories

module.exports.addInventory = async (Prize, data) => {
    try{
        let prize = await Prize.findById(data.id);
        if(!prize){
            throw 'Prize not found';
        }
        prize.inventories.push(data.inventoryId);
        await prize.save();
        return 'Inventory added successfully!'
    }catch(err){
        throw err;
    }
}



