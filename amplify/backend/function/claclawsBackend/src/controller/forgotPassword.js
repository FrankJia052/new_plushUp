const User = require('../schemas/userSchema');
const crypto = require('crypto');
const mailSender = require('../config/mailSender');
const { Request, Response } = require('express');
const bcrypt = require('bcryptjs');
const Result = require('../helper/results');
const services = require("../model/services")

//Constant to check the expiration time of the token in minutes
const LINK_EXPIRATION_MINUTES = 6;

/**
 *
 * @param {Request} req
 * @param {Response} res
 */
module.exports.changePassword = async (req, res) => {
  const result = new Result();
  const { email, token, password, password2 } = req.body;
  try {
    //Validate token before changing password
    await validateToken(token, email);
    if(!password) throw "ERROR: Please enter the new password";
    if(!password2) throw "ERROR: Please confirm your new password";
    if(password != password2) throw "ERROR: Passwords do not match";
    const hash = await bcrypt.hash(password, 10);
    await User.updateOne(
      { email },
      { $set: { password: hash, 'resetToken.token.value': null, updatedAt: new Date() } }
    );
    result.setMessage("Password reset is successful", 200, true);
    res.status(result.code).json(result);
  } catch (err) {
    result.setMessage(err.error, err.status, false);
    res.status(result.code).json(result);
  }
};

/**
 * Send password reset link to the user
 * @param {Request} req
 * @param {Response} res
 */
module.exports.sendPasswordResetLink = async (req, res) => {
  const { email } = req.params;
  const result = new Result();
  try {
    const user = await User.findOne({ email });

    if (!user) throw 'ERROR: A user with this email does not exist!!';
    
    switch (user.provider) {
      case "facebook":
      case "google":
        throw 'ERROR: Please enter an email that you registered with us';
    }

    const token = crypto.randomBytes(32).toString('hex');

    await User.updateOne(
      { email },
      { $set: { 'resetToken.token.value': token, 'resetToken.token.createdAt': new Date() } }
    );

    const url = `https://clashoftheclaws.com/reset?email=${email}&token=${token}`;
    // await mailSender(
    //   email,
    //   'Claclaws Password Reset',
    //   `<p>Click this link to reset your password: <a href=${link}>${link}</a></p>. <b>This link will expire in ${LINK_EXPIRATION_MINUTES} minutes.</b><p>If you didn't make this request, please ignore this message</p>`
    // );

    await services.sendResetPasswordEmail(email, url)
    result.setMessage("Password reset link has been sent to your email", 200, true);
    res.status(result.code).json(result);
  } catch (err) {
    res.status(400).json({ status: false, error: err });
  }
};

/**
 *
 * @param {Request} req
 * @param {Response} res
 */
module.exports.validateResetToken = async (req, res) => {
  const { email, token } = req.query;
  try {
    //console.log("EMAIL->>", email);
    //console.log("Token->>", token)
    const result = await validateToken(token, email);

    res.status(200).json({ status: true, msg: result });
  } catch (err) {
    //console.log(err);
    res.status(err.status).json({ status: false, error: err.error });
  }
};

/**
 * This function will validate the token and throw an error if it's invalid or if it has expired, will return an OK message
 * @param {string} token
 * @param {string} email
 */
const validateToken = async (token, email) => {
  const user = await User.findOne({ email, 'resetToken.token.value': token });
  if (!user) {
    throw { status: 404, error: 'Invalid token or email' };
  } else {
    //console.log(user.resetToken.token.createdAt)
    const minutes = calculateTimeDifference(new Date(), user.resetToken.token.createdAt);
    //console.log(minutes);
    if (minutes >= LINK_EXPIRATION_MINUTES) throw { status: 401, error: "This link has expired" };
  }

  return "Ok, valid token";
};

/**
 *
 * @param {Date} date1 - The date/time of when the token was created
 * @param {Date} date2 - The current date/time
 * @returns {number}
 */
const calculateTimeDifference = (date1, date2) => {
  let diff = (date2.getTime() - date1.getTime()) / 1000;
  diff /= 60;
  return Math.abs(diff);
};

