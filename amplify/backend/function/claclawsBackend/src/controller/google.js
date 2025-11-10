
const jwt=require("jsonwebtoken");
const { googleUrl, oauth2Client } = require("../config/googleConfig");
const UserModel=require("../schemas/userSchema");
const Result=require("../helper/results");

const consts = require('../helper/consts')
//~ Google Oauth Feature Description

//^ Step Configuration 
//* 1. First we need to create the api key and api secret
//* 2. Request authorization to google oauth server and set paramete that identify your application
//* example claclaws using client id and secret and also parameters that define the permission that user will be asked to grant

// * Using Api key and secret we generate the oauth url

//^ After we click the url, we get all consent form and stuff and if the user has done everything correctly we call the callback with the access code

//^ Step Callback 

//* After all the consent and everything we get the access code and using that access code we get the token using Using Oauth Client Object that we set in Configuration
//* And using that token we pass it in the request headers and call the google service api of what we want

const googleSignIn = async (req, res) => {
    const result=new Result();
    // console.log(`${req.method} ${req.url} was called`)
    try {
        //* Authroization Generate Url
        const url = googleUrl();
        // console.log("Authorization Server Url with Scopes and Object as Paramter =>", url);
        res.redirect(url)
        //   res.status(200).send({url:url});
    } catch (err) {
        console.log("Error =>", err);
        result.errorHandler(err, result, consts.HttpCode.E401);
        return res.status(result.code).json(result);
    }
}

const googleCallback = async (req, res) => {
    const result=new Result();
    try {
        //* With the req.query code we can get the token and with the token we can call services of that authserver
        const tokenResponse = await oauth2Client.getToken(req.query.code)
        // console.log("Token =>",tokenResponse)
        // console.log(tokenResponse.tokens.access_token)

        //* We got the access token now we will gte the google data as per the scope that we diefined
        //* We have to pass the token as bearer token
        const options = {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${tokenResponse.tokens.access_token}`
            }
        }
        const userinfo = await fetch('https://people.googleapis.com/v1/people/me?personFields=names,emailAddresses,birthdays,genders,photos', options)
        const userdata = await userinfo.json();
        userdata.provider="google"
        console.log("User Data from Google =>",userdata)
        const googleEmail=userdata.emailAddresses[0].value;
        const displayName=userdata.names[0].displayName
        const avatar=userdata.photos[0].url;
        let {year,month,day}=userdata.birthdays[0].date;
        if (month<10){
            month=`0${month}`;
        }
        

        let userData=await UserModel.findOne({email:googleEmail});
        if(!userData){
             userData=new UserModel({
                userName:displayName,
                provider:userdata.provider,
                email:googleEmail,
                birth:`${year}-${month}-${day}`,
                password:'Unknown Google Password',
                address:'Unknown',
                postalCode:'Unknown',
                image:avatar
            })
             userData=await userData.save();
            console.log("USer Saved in Database")
        }
        //TODO Future Scope for User Log you can write here
        // else{

        // }
        const jwttoken=jwt.sign({userData},process.env.JWT_TOKEN,{ expiresIn: "1d" })

        const cookieoptions = {
            // httpOnly: true,
            httpOnly: false,
            expiresIn: '1d'
          }
        
          res.cookie("jwtcookietoken", jwttoken, cookieoptions);
          result.setData({...userData.toObject(), authorizationToken:jwttoken})
          return res.status(result.code).json(result); 

    } catch (err) {
        console.log("Error =>", err)
        result.errorHandler(err, result, consts.HttpCode.E401);
        return res.status(result.code).json(result);
    }
}

module.exports = { googleSignIn, googleCallback };
