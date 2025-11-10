
const {google}=require("googleapis");

const oauth2Client=new google.auth.OAuth2(
    process.env.GOOGLE_OAUTH_CLIENT_ID,
    process.env.GOOGLE_OAUTH_CLIENT_SECRET,
    process.env.GOOGLE_OAUTH_REDIRECT_URL,
)

//* Basically  Scopes define the specific actions applications can be allowed to do on a user's behalf
const scopes=[
  // 'https://www.googleapis.com/auth/userinfo.email',
  // 'https://www.googleapis.com/auth/user.birthday.read',
  // 'https://www.googleapis.com/auth/user.gender.read',
  "https://www.googleapis.com/auth/userinfo.profile"
]

//* Authroization Generate Url

const authorizationUrl=oauth2Client.generateAuthUrl({
  access_type:'offline',
  scope:scopes,
  include_granted_scopes:true,
})

const googleUrl=()=>{
    return authorizationUrl;
}

module.exports= {googleUrl,oauth2Client};
