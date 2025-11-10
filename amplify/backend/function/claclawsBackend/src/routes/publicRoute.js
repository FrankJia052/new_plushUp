const express = require('express')
const router = express.Router()
const messageController = require('../controller/message')
const announcement=require("../controller/announcement");
const userController = require("../controller/user")
const prizeController = require("../controller/prize")
const extraRewardController = require("../controller/extraReward")
const dailyRewardController = require("../controller/dailyReward")
const resetPasswordController = require("../controller/resetPassword")
const googleController=require("../controller/google")
const facebook = require('../controller/facebook');
const forgot = require('../controller/forgotPassword');
const resetController=require("../controller/resetPassword");


// user
router.post('/sendOtp',userController.sendotp)
router.post('/signUp', userController.signUp);
router.post('/signIn', userController.signIn);
router.post('/reset',resetController.resetPassword);
// router.get('/reset/:token&:email',resetController.validateResetToken);

router.post('/message/create', messageController.createMessage)

// reset password
router.post('/resetPassword/send', resetPasswordController.sendResetPassword)
router.patch('/resetPassword/reset', resetPasswordController.resetPassword)


// extra reward
router.get('/extraReward/list', extraRewardController.getExtraRewardForPublic)
// daily reward
router.get('/dailyReward/list', dailyRewardController.getDailyRewardForPublic)


//^Facebook!!!//
//This route will redirect to the facebook login page
router.get('/login/facebook', facebook.login_redirect);

//This route will generate the access token that is neccessary to get the user data
router.get('/oauth-redirect', facebook.oAuth_redirect);

//This route will get the user data and perform the login logic and save the user to the database if it's a new user
router.get('/me', facebook.login);
 
//Testing route
router.get('/profile', (req, res) => {
  res.send("Login successful");
})

//^End//

// announcement

router.get('/announcement', announcement.getAllActiveAnnouncements);
// router.get('/prize/category', prize.getByCategory);

// prize
router.get('/getPrizesByCategory', prizeController.getPrizeByCategory)

//^ Third Party Sing In Routes

router.get('/login/google/uri',googleController.googleSignIn);
router.get('/auth/google/callback',googleController.googleCallback);

//test forgot
//router.get('/forgot/:id', forgot.setResetToken);
router.get('/forgot/:email', forgot.sendPasswordResetLink);
router.post('/forgot/token/validate', forgot.validateResetToken);
router.post('/forgot/password/change', forgot.changePassword);

module.exports = router