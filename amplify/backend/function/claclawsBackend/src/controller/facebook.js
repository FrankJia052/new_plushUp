const User = require("../schemas/userSchema");
const jwt = require('jsonwebtoken');
const utils = require("../helper/utils");
const axios = require('axios');
const Inventory = require('../schemas/inventorySchema');
const Result = require('../helper/results');

module.exports.login_redirect = (req, res) => {
  res.redirect(`https://www.facebook.com/v6.0/dialog/oauth?client_id=${process.env.FACEBOOK_CLIENT_ID}&redirect_uri=${encodeURIComponent('http://localhost:8080/v2/claclaws/public/oauth-redirect')}`);
}

module.exports.oAuth_redirect = async (req, res) => {
  try {
    const authCode = req.query.code;
    const accessTokenUrl = `https://graph.facebook.com/v6.0/oauth/access_token?client_id=${process.env.FACEBOOK_CLIENT_ID}&client_secret=${process.env.FACEBOOK_CLIENT_SECRET}&redirect_uri=${encodeURIComponent('http://localhost:8080/v2/claclaws/public/oauth-redirect')}&code=${encodeURIComponent(authCode)}`;
    //console.log(accessTokenUrl);
    const accessToken = await axios.get(accessTokenUrl).then(res => res.data['access_token']);
    console.log(accessToken);
    res.cookie('accessToken', accessToken, { expiresIn: '1d', httpOnly: false });
    res.redirect(`/v2/claclaws/public/me?accessToken=${encodeURIComponent(accessToken)}`);
  } catch (err) {
    console.log(err)
    res.json(err)
  }
}

//Login logic using facebook with FB user data
module.exports.login = async (req, res, next) => {
  const result = new Result();
  try {
    const accessToken = req.query.accessToken;
    if(accessToken != req.cookies.accessToken) {
      throw "Invalid access token!"
    }
    const data = await axios.get(`http://graph.facebook.com/me?access_token=${encodeURIComponent(accessToken)}&fields=id,name,email,birthday`).then(res => res.data);
    console.log('DATA->>>', data);
    let bday = new Date(data.birthday);
    const bYear = bday.getFullYear();
    const bMonth = bday.getMonth() + 1 < 10 ? `0${bday.getMonth() + 1}` : bday.getMonth() + 1;
    const bDate = bday.getDate() < 10 ? `0${bday.getDate()}` : bday.getDate();
    const birthday = `${bYear}-${bMonth}-${bDate}`;
    //Check if fb user exists or not
    const user = await User.findOne({ email: data.email, provider: "facebook" });
    if(!user) {
      console.log('A new user is trying to log in!')
      const newUser = new User({
        userName: data.name,
        email: data.email,           
        password: "Unknown facebook login",
        provider: 'facebook', 
        birth: birthday,
        address: "unknown",
        postalCode: "unknown",
        image: utils.getAvatar(data.name)
      })

      // create inventory to user
      const newInventory = new Inventory({ user: newUser._id })
      await newInventory.save()
      newUser.inventory = newInventory._id

      const result = await newUser.save();
      const token = jwt.sign({ user: result }, process.env.JWT_TOKEN, { expiresIn: "1d" });

      res.cookie('facebookJwtToken', token, {
        // httpOnly: true,
        httpOnly: false,
        expiresIn: '1d'
      });
      console.log("New User->>>>", result);
    } else {
      console.log('An old user is signing in!');
      const token = jwt.sign({ user }, process.env.JWT_TOKEN, { expiresIn: '1d' });
      res.cookie('facebookJwtToken', token, {
        // httpOnly: true,
        httpOnly: false,
        expiresIn: '1d'
      })
    }
    res.redirect('https://dynamic-babka-b0c385.netlify.app/home');
    //res.redirect('http://localhost:8080/v2/claclaws/public/profile');
  } catch (err) {
    if(err.code == 11000) {
      //return res.status(400).json({code: 400, status: false, msg: "This associated email is already being used by another account"});
      result.setMessage("This associated email is already being used by another account", 400, false);
      //result.errorHandler(err, result)
      return res.status(result.code).json(result);
    }
    //res.status(500).send({code: 500, status: false, msg: err});
    result.errorHandler(err, result, 500);
    res.status(result.code).json(result)
  }
}


// passport.serializeUser((user, cb) => {
//   console.log("USER->>>", user)
//   cb(null, user);
// })

// passport.deserializeUser((obj, cb) => {
//   console.log("OBJ->>>", obj)
//   cb(null, obj);
// })

//Facebook login link
/**
 https://www.facebook.com/login.php?skip_api_login=1&api_key=1313810565946815&kid_directed_site=0&app_id=1313810565946815&signed_next=1&next=https%3A%2F%2Fwww.facebook.com%2Fv3.2%2Fdialog%2Foauth%3Fresponse_type%3Dcode%26redirect_uri%3Dhttp%253A%252F%252Flocalhost%253A8080%252Fv2%252Fclaclaws%252Fpublic%252Fauth%252Ffacebook%252Fcallback%26scope%3Demail%252Cuser_birthday%26client_id%3D1313810565946815%26ret%3Dlogin%26fbapp_pres%3D0%26logger_id%3D76173948-4a24-4e65-afa6-1e66d0029061%26tp%3Dunspecified&cancel_url=https%3A%2F%2Flocalhost%3A8080%2Fv2%2Fclaclaws%2Fpublic%2Fauth%2Ffacebook%2Fcallback%3Ferror%3Daccess_denied%26error_code%3D200%26error_description%3DPermissions%2Berror%26error_reason%3Duser_denied%23_%3D_&display=page&locale=en_US&pl_dbl=0 
 * 
*/
// passport.use(new FacebookStrategy({
//   clientID: process.env.FACEBOOK_CLIENT_ID,
//   clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
//   callbackURL: "http://localhost:8080/v2/claclaws/public/auth/facebook/callback",
//   profileFields: ['id', 'emails', 'name', 'birthday']
// }, async (accessToken, refreshToken, profile, done) => {
//   //const email = profile.emails[0].value
//   const data = { id, email, first_name, last_name, birthday } = profile._json;
//   const name = `${data.first_name} ${data.last_name}`;
//   let user = await User.findOne({ email: data.email });
//   console.log(data.email)
//   let bday = new Date(data.birthday);
//   const bMonth = bday.getMonth() + 1 < 10 ? `0${bday.getMonth() + 1}` : bday.getMonth() + 1;
//   const bDate = bday.getDate() < 10 ? `0${bday.getDate()}` : bday.getDate();
//   bday = `${bday.getFullYear()}-${bMonth}-${bDate}`;
//   console.log(`Happy birthday: ${bday}`)
//   if(!user) {
//     const newUser = new User({
//       userName: name,
//       email: data.email,           
//       password: "facebook",
//       provider: 'facebook', 
//       birth: bday,
//       address: "unknown",
//       postalCode: "unknown",
//       image: utils.getAvatar(name)
//     })

//     const Newuser = await newUser.save();
//     console.log('A new user has been added!')
//     user = Newuser;
//   }
  
//   //UserLog logics
//   //* Date Logic for checking Streak
   
//     //* Present Date
//     let todayDate=new Date();
//     todayDate.setDate(todayDate.getDate());
    
//     //* One Day before today
//     let yesterdayDate=new Date();
//     yesterdayDate.setDate(yesterdayDate.getDate()-1);
//     todayDate = utils.getFormatedDate(todayDate)
//     yesterdayDate = utils.getFormatedDate(yesterdayDate)

//     // console.log("Today Date : ",todayDate);
//     // console.log("Yesterd Day :",yesterdayDate);
//     // process.exit()
    
//     //* Lets check if the userLog Details for the streak
//     let userLogDetails=await Userlog.findOne({userId:user._id});
//     const reset=resetCumulativeVariable(userLogDetails);
//     //* New Month is Started, we reset the cumulative to zero and monthHistory of claimed as empty array
//     if(reset){
//       userLogDetails.cumulative=0;
//       userLogDetails.monthHistory=[];
//       userLogDetails.extraRewards = [];

//     }

//     //* If no userLog, he is login for the first time
//     if(!userLogDetails){
//       const userLogRecord=new Userlog({
//         userId:user._id,
//         lastlogin:null,
//       })
//       userLogRecord.logDetails.push(todayDate);
//       const logRecord=await userLogRecord.save();
//       user.userLog=logRecord._id;
//       // TODO
//       const test=await user.save();
//     }
//     //* User has logged In before and its not the first time
//     else{
//       //* Check if today date exists in User Log
//       if(userLogDetails.lastlogin==null){
//         userLogDetails.lastlogin=userLogDetails.logDetails[0];
//         if(userLogDetails.lastlogin==yesterdayDate){
//           userLogDetails.streak=userLogDetails.streak+1;
//           userLogDetails.logDetails.push(todayDate);
//           //* When we push any new date in array that means its a new day, so we update the claim to false so the user can claim if he has not for that day
//           userLogDetails.claimed=false;
//           userLogDetails.lastlogin=todayDate;          
//         }
        
//         userLogDetails=await userLogDetails.save();
//       }
//       else{
//         //* Streak Calculation Logic
//         // console.log(userLogDetails.lastlogin);
//         // process.exit();
//         if(userLogDetails.lastlogin==todayDate){
//           userLogDetails.streak=userLogDetails.streak;
//         }
//         else if(userLogDetails.lastlogin==yesterdayDate){
//           userLogDetails.streak+=1;
//           userLogDetails.lastlogin=todayDate;
//           userLogDetails.logDetails.push(userLogDetails.lastlogin);
//           //* When we push any new date in array that means its a new day, so we update the claim to false so the user can claim if he has not for that day
//           userLogDetails.claimed=false;
      
//           // console.log("Streak Incremenet User Log Details",userLogDetails)
//         }
//         else{
//           userLogDetails.streak=1;
//           userLogDetails.lastlogin=todayDate;
//           userLogDetails.logDetails.push(userLogDetails.lastlogin);
//           //* When we push any new date in array that means its a new day, so we update the claim to false so the user can claim if he has not for that day
//           userLogDetails.claimed=false;
//         }
//         // console.log("UserLog Final Details",userLogDetails);
//         userLogDetails=await userLogDetails.save();
//       }

//     }
//   return done(null, user)
// }
// ));

//*Checks if the current date is the date of the new month or not
function resetCumulativeVariable(UserLog){
  console.log(UserLog)
  const today=new Date();
  const month= today.getMonth();
  const year=today.getFullYear();
  console.log("Today =>",today);
  console.log("Month =>",month);
  console.log("Year =>",year);
  const firstday=new Date(year,month,1).getDate();
  console.log("First Day",firstday)
  const lastday=new Date(year,month+1,0).getDate();
  console.log("Last Day of the Month =>",lastday);
  
  if(today.getDate()>=firstday && today.getDate()<=lastday){
    return false;
  }
  else{
    return true
  }

}
//!Reference/Credit: https://stackoverflow.com/questions/47140332/passport-authenticate-callback-not-being-executed
//Facebook response format
/**
 * Response Format:
 * 
  "id": "122102768630021995", 

  "name": {
  "familyName": "Dmsolving",
  "givenName": "Claclaws"
  },

  "emails": [
  {
  "value": "keith@claclaws.com"
  }
  ],

  "provider": "facebook",

  "_raw": "{\"id\":\"122102768630021995\",\"email\":\"keith\\u0040claclaws.com\",\"last_name\":\"Dmsolving\",\"first_name\":\"Claclaws\"}",

  "_json": {
  "id": "122102768630021995",
  "email": "keith@claclaws.com",
  "last_name": "Dmsolving",
  "first_name": "Claclaws"
  }
  }
 */
// module.exports.faceBook = async (req, res, next) => {
//   passport.authenticate("facebook", (err, user) => {
//     const result = new Result();
//     if (err) {
//       return res
//         .status(400)
//         .json({ code: 400, status: false, msg: err.message });
//     }

//     const options = {
//       // httpOnly: true,
//       httpOnly: false,
//       expiresIn: '1d'
//     }
//     const token = jwt.sign({user}, process.env.JWT_TOKEN, { expiresIn: "1d" });
//     res.cookie("facebookjwtcookietoken", token, options); 
//     res.redirect(`https://dynamic-babka-b0c385.netlify.app/home`);
//     //res.redirect('http://localhost:8080/v2/claclaws/public/profile');
//   })(req, res, next);
// };




