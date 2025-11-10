const Result = require("../helper/results")
const Message = require("../schemas/messageSchema")
const common = require("../model/common")
const utils = require("../helper/utils")

module.exports.createMessage = async (req, res) => {
    const result = new Result()
    const { name, email, message } = req.body
    const requiredParams = [name, email, message]
    try {
        common.paramsValidation(requiredParams)
        const newMessage = new Message({
            name,
            email,
            message
        })
        await newMessage.save()
        result.setSuccessMessage('Create Message: Successful')
        result.setData(newMessage)
        return res.status(result.code).json(result)
    } catch (err) {
        console.log(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

const MIN_PAGESIZE = 0;
const MAX_PAGESIZE = 100

module.exports.viewAllMessage = async (req, res) => {
    const result = new Result()
    let {pageSize , currentPage, searchKey}=req.query;
    try {
        if(searchKey) searchKey = searchKey.trim();
         //^ Regex for checking if the admin enter some keys in search, result related to that will be shown
         const searchRegex = new RegExp(searchKey, 'i');
         const result1={};
         let totalCount= await Message.find({message:{$regex:searchRegex}})
         totalCount=totalCount.length;
         
        if(pageSize && !currentPage) throw `currentPage parameter is required along with pageSize for pagination`;
        if(currentPage &&!pageSize) throw `pageSize parameter is required along with currentPage for pagination`
        
        if(pageSize && currentPage){
            if(!utils.numberCheck(pageSize) || !utils.numberCheck(currentPage)) throw "Invalid type for pageSize or currentPage parameter"
            if(pageSize>MAX_PAGESIZE) throw `pageSize exceeded  the max size ${MAX_PAGESIZE}`;
            if(pageSize<=MIN_PAGESIZE) throw `pageSize is less then min size ${MIN_PAGESIZE}`;
            // result1.rowsPerPage=pageSize==0?totalCount:pageSize;

            let pageRange=Math.ceil(totalCount/pageSize);
            // console.log("Page that can exist for given pageSize ",totalCount)
            let totalPages = pageRange

            if(currentPage > totalPages) throw ` Page Exceeded the Record and pageSize Range, Page lies in the range 1 to ${pageRange} for the pageSize ${pageSize}`;
            
            result1.totalPage = totalPages;
            result1.pageSize = +pageSize;
            result1.currentPage = +currentPage;
        }

        const list=await Message.find({message:{$regex:searchRegex}})
        .skip((currentPage-1)*pageSize)
        .limit(pageSize)

        if(!list){
            result.setMessage("View All Message: no list");
            return res.status(result.code).json(result);
        }

        result.setSuccessMessage("View all messages: success");
        result1.totalData=totalCount;
        result1.data=list;
        result.setData(result1)
        return res.status(result.code).json(result)

    }
    catch(err){
        console.log(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.readMessage = async (req, res) => {
    const result = new Result()
    const { id } = req.params
    if (!id) {
        result.setMessage("Read Message: id missing")
        return res.status(result.code).json(result)
    }
    try {
        const message = await Message.findById(id)
        if (!message) {
            result.setMessage("Read Message: invalid id")
            return res.status(result.code).json(result)
        }
        message.read = true
        await message.save()
        result.setSuccessMessage("Read Message: seccessful")
        return res.status(result.code).json(result)
    } catch (err) {
        console.log(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}

module.exports.deleteMessage = async (req, res) => {
    const result = new Result()
    const { id } = req.params
    if (!id) {
        result.setMessage("Delete Message: id missing")
        return res.status(result.code).json(result)
    }
    try {
        const message = await Message.findById(id)
        if (!message) {
            result.setMessage("Delete Message: invalid id")
            return res.status(result.code).json(result)
        }
        await message.deleteOne()
        result.setSuccessMessage("Delete Message: seccessful")
        return res.status(result.code).json(result)
    } catch (err) {
        console.log(err)
        result.errorHandler(err, result)
        return res.status(result.code).json(result)
    }
}