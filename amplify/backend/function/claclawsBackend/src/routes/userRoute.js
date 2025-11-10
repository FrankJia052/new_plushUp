const express=require("express");
const router=express.Router();
const fileupload=require("express-fileupload");
const user=require("../controller/user");
const announcement=require("../controller/announcement");
const {auth}=require("../auth")
const loginReward=require("../controller/loginReward");
const extraRewardController = require('../controller/extraReward')
const dailyRewardController = require('../controller/dailyReward')
const inventoryController = require('../controller/inventory')

router.use(fileupload());


router.get("/auth/google",(req,resp)=>{
    resp.send("Hello Trying to login using google")
})

router.post('/sendOtp',user.sendotp)
router.post('/signUp', user.signUp);
router.post('/signIn', user.signIn);

router.patch('/friend/add', user.addFriend);
router.patch('/address/change', user.changeAddress);
router.patch('/token/add', user.addToken);
router.patch('/password/change', user.changePassword);
// router.patch('/password/forgot', user.forgotPassword);


// user extra reward
router.post('/userExtraReward/claim', extraRewardController.claimExtraReward)
router.get('/userExtraReward/:userId', extraRewardController.getExtraRewardForUsers)

// user daily reward
router.post('/userDailyReward/claim', dailyRewardController.claimDailyReward)
router.get('/userDailyReward/:userId', dailyRewardController.getDailyRewardForUser)

// inventory
router.get('/inventory/:userId', inventoryController.getInventoryForUser)


// //* Route Used for Daily Login Checking Reward
// router.post('/daily/logdetails',loginReward.listUserLogs);
// router.get('/extraReward/list',loginReward.getExtraRewardsByUser);
// router.post('/month/rewards',loginReward.getRandomTokenReward);
// router.post('/extra/reward/claim',loginReward.extraRewardClaim);
// router.patch('/reward/claim',loginReward.claim)
module.exports=router;