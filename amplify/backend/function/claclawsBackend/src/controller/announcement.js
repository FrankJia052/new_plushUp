const Announcement = require('../schemas/announcementSchema')
const User=require("../schemas/userSchema");
const Result = require("../helper/results");
const promotions=require("../schedule/promotionalEmail")

//* Constant
const MAXIMUM_PER_PAGE = 100;

//* Players can View All Active Announcement
module.exports.getAllActiveAnnouncements = async (req, res) => {
    const result = new Result();    
    try {
        const announcements = await Announcement.find({isActive: true})

        result.setSuccessMessage("Announcements List: All Active List")
        result.setData(announcements);

        return res.status(result.code).json(result);
    } catch (err) {
        result.errorHandler(err, result);
        return res.status(result.code).json(result)
    }
}

//^ Minimum records to show on a page is 10
//^ Maximum records to show on a page is 50

module.exports.adminGetAllAnnouncements = async (req, res) => {
    const result = new Result();
    const { searchKey, currentPage, pageSize } = req.query;
    const searchQuery = searchKey?.trim();    
    try {
        let announcements = null;
        let data = null;

        const findConfig = searchKey ? { $or: [
            {title: { $regex: new RegExp(searchQuery, 'i')}}, 
            {content: { $regex: new RegExp(searchQuery, 'i') }}
        ]} : {};

        const announcementCount = await Announcement.find(findConfig).count().sort({createdAt: -1});
        const totalPage = Math.ceil(announcementCount / +pageSize);

        if(!currentPage && pageSize || !pageSize && currentPage) {
            //announcements = await Announcement.find(findConfig).limit(+pageSize);
            throw "currentPage and pageSize is required for pagination"
        }        
        else if(currentPage && pageSize) {
            if(!+currentPage || !+pageSize) {
                throw "currentPage and pageSize query parameters must be valid numbers!";
            }
            if(+currentPage < 1 || +pageSize < 1) {
                throw "ERROR: currentPage or pageSize must be 1 or greater than 1"
            }
            if(+pageSize > MAXIMUM_PER_PAGE) {
                throw `ERROR: pageSize has a maximum of ${MAXIMUM_PER_PAGE}`
            }
            if(+currentPage > totalPage) {
                throw "currentPage out of range"
            } else {
                //currentPage must be 1 if you try to search, else searchKey will be broken
                announcements = await Announcement.find(findConfig).skip((+currentPage - 1) * +pageSize).limit(+pageSize).sort({createdAt: -1});
                result.setSuccessMessage(`List of announcement: showing ${+currentPage} out of ${totalPage}`)
                data = {totalData: announcementCount,totalPage: totalPage, currentPage: +currentPage, pageSize: +pageSize, data: announcements};
            }
        } else {
            announcements = await Announcement.find(findConfig).sort({createdAt: -1});
            result.setSuccessMessage("Announcements List: All List")
            data = { totalData: announcementCount, data: announcements};
        }
        result.setData(data);
        return res.status(result.code).json(result);
    } catch (err) {
        result.errorHandler(err, result);
        return res.status(result.code).json(result)
    }
}

module.exports.createAnnouncement = async (req, res) => {
    const result = new Result();
    const {title, content} = req.body
    if(!title) {
        result.setMessage('Create Announcement: missing title')
        return res.status(result.code).json(result)
    }
    if(!content) {
        result.setMessage('Create Announcement: missing content')
        return res.status(result.code).json(result)
    }
    try {
        const announcement = new Announcement({
            title,
            content,
        })
        const newAnnouncement = await announcement.save()

        result.setSuccessMessage("Create one Announcement successfully")
        result.setData(newAnnouncement);

        //* when an announcement is created, we send the email to all users
        const userData=await User.find({},{userName:1,email:1});
        promotions(userData);

        return res.status(result.code).json(result);
    } catch (err) {
        result.errorHandler(err, result);
        return res.status(result.code).json(result)
    }
}

module.exports.updateAnnouncement = async (req, res) => {
    const result = new Result();
    const {id, title, content} = req.body
    if(!id) {
        result.setMessage('Update Announcement: missing id')
        return res.status(result.code).json(result)
    }
    if(!title && !content) {
        result.setMessage('Update Announcement: nothing change')
        return res.status(result.code).json(result)
    }
    try {
        const announcement = await Announcement.findById(id)
        if(!announcement) {
            result.setMessage('Update Announcement: invalid id')
            return res.status(result.code).json(result)
        }

        announcement.title = title ?? announcement.title
        announcement.content = content ?? announcement.content
        announcement.updatedAt = Date.now()

        const newAnnouncement = await announcement.save()

        result.setSuccessMessage("Announcement Update: Seccuess!")
        result.setData(newAnnouncement)
        return res.status(result.code).json(result);
    } catch (err) {
        result.errorHandler(err, result);
        return res.status(result.code).json(result)
    }
}

module.exports.fetchOneAnnouncementById = async (req, res) => {
    const result = new Result()
    const {id} = req.params
    if(!id){
        result.setMessage('Fetch Announcement: id missing')
        return res.status(result.code).json(result)
    }

    try{
        const announcement = await Announcement.findById(id)
        if(!announcement) {
            result.setMessage('Fetch Announcement: id invalid')
            return res.status(result.code).json(result)
        }

        result.setSuccessMessage('Fetch Announcement: success')
        result.setData(announcement)
        return res.status(result.code).json(result);

    }catch(err){
        console.log(err)
        result.errorHandler(err, result);
        return res.status(result.code).json(result)
    }
}


module.exports.enableAnnouncement = async (req, res) => {
    const result = new Result();
    const {id} = req.params
    if(!id) {
        result.setMessage('Active Announcement: id missing')
        return res.status(result.code).json(result)
    }
    try{
        const announcement = await Announcement.findById(id)
        
        if(!announcement) {
            result.setMessage('Active Announcement: id invalid')
            return res.status(result.code).json(result)
        }
        if(announcement.isActive) {
            result.setMessage('Active Announcement: already active')
            return res.status(result.code).json(result)
        }
        announcement.isActive = true
        await announcement.save()

        result.setSuccessMessage('Active Announcement: success')
        return res.status(result.code).json(result);
    }catch(err){
        console.log(err)
        result.errorHandler(err, result);
        return res.status(result.code).json(result)
    }
}



module.exports.disableAnnouncement = async (req, res) => {
    const result = new Result();
    const {id} = req.params
    if(!id) {
        result.setMessage('Disable Announcement: id missing')
        return res.status(result.code).json(result)
    }
    try{
        const announcement = await Announcement.findById(id)
        
        if(!announcement) {
            result.setMessage('Disable Announcement: id invalid')
            return res.status(result.code).json(result)
        }
        if(!announcement.isActive) {
            result.setMessage('Disable Announcement: already disabled')
            return res.status(result.code).json(result)
        }

        announcement.isActive = false
        await announcement.save()
        result.setSuccessMessage('Disable Announcement: success')
        return res.status(result.code).json(result);
    }catch(err){
        result.errorHandler(err, result);
        res.status(result.code).json(result)

    }
}