const userLogDetails=require("../schemas/userLogDetails");
const mongoose=require("mongoose");

let cachedUserLogs=null;

module.exports.initialize=async()=>{
try{
    if(cachedUserLogs){
        return cachedUserLogs;
    }
    const db=await mongoose.connect('mongodb+srv://claclaws:dmsolvingclaclaws@clawclaws-beta.m04xbln.mongodb.net/Claclaws');
    const UserLog=mongoose.model('UserLog',userLogDetails)
    return UserLog
}
catch(err){
    console.log("Error in Initializing UserLog",err)
    return err;
}

}

