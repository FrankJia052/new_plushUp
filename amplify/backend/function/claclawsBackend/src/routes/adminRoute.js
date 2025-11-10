const express=require("express");
const router=express.Router();
const multer = require('multer');
// const upload = multer();
const {upload} = require('../config/upload')
// const { adminAuth } = require('../auth');
// Controller Imports

const {listAllUsersForAdmin,getById,getByEmail,enable,disable}=require("../controller/user")
const inventory=require("../controller/inventory");
const prize=require("../controller/prize");
const bundle=require("../controller/bundle");
const announcement=require("../controller/announcement");
const category = require('../controller/category');
const messageController = require("../controller/message")
const extraRewardController = require("../controller/extraReward")
const { rateLimiter,requestIp } = require('../middleware/rateLimiter');
const dailyRewardController = require('../controller/dailyReward')

router.use(requestIp.mw())
router.use(rateLimiter);
// router.use(adminAuth);
// Paths

router.get("/list", listAllUsersForAdmin)
router.get('/list/:id', getById);
// router.get('/list/email/:email', getByEmail);
router.patch('/enable/:id', enable);
router.patch('/disable/:id', disable);

// Admin can perform opertions on Inventory
router.get('/inventory/list', inventory.list);
router.get('/inventory/:id', inventory.getById);

router.post('/prize/create', upload.single("image"), prize.createPrize);
router.delete('/prize/delete/:id',prize.deletePrize);
router.get('/prize/view',prize.viewAllPrize);
router.get('/prize/view/:id',prize.viewPrize);
router.patch('/prize/update', upload.single("image"), prize.update);

// Admin can perform opertions on Bundle
router.post('/bundle/create',upload.single("image"), bundle.create);
router.get('/bundle/list', bundle.list);
router.get('/bundle/:id', bundle.getById);
router.patch('/bundle/price/change', bundle.updatePrice);

//announcement
router.get('/announcement', announcement.adminGetAllAnnouncements)
router.get('/announcement/:id', announcement.fetchOneAnnouncementById)
router.post('/announcement/create', announcement.createAnnouncement)
router.patch('/announcement/update', announcement.updateAnnouncement)
router.patch('/announcement/enable/:id', announcement.enableAnnouncement);
router.patch('/announcement/disable/:id', announcement.disableAnnouncement);


router.get('/category/list', category.list);
router.get('/category/list/:id', category.getById);
router.post('/category/create', category.create);
router.delete('/category/delete/:id', category.delete);
router.patch('/category/update', category.update);
router.get('/category/name/:name', category.getByName);
// message: read and delete
router.get('/message/viewAll', messageController.viewAllMessage)
router.patch("/message/read/:id", messageController.readMessage)
router.delete('/message/delete/:id', messageController.deleteMessage)

// extra reward
router.post("/extraReward/create", extraRewardController.adminCreateExtraReward)
router.get("/extraReward/list", extraRewardController.getExtraRewardForAdmin)
router.patch("/extraReward/update", extraRewardController.updateExtraReward)
router.patch("/extraReward/enable/:id", extraRewardController.enableExtraReward)
router.patch("/extraReward/disable/:id", extraRewardController.disableExtraReward)
router.delete("/extraReward/delete/:id", extraRewardController.deleteExtraReward)

// daily reward
router.post("/dailyReward/create", dailyRewardController.createDailyReward)
router.get("/dailyReward/list", dailyRewardController.getDailyRewardForAdmin)
router.patch("/dailyReward/update", dailyRewardController.updateDailyReward)
router.patch("/dailyReward/enable/:id", dailyRewardController.enableDailyReward)
router.patch("/dailyReward/disable/:id", dailyRewardController.disableDailyReward)
router.delete("/dailyReward/delete/:id", dailyRewardController.deleteDailyReward)

// test
// router.get("/addExtraReward/test", extraRewardController.testAddExtraReward)

module.exports=router;