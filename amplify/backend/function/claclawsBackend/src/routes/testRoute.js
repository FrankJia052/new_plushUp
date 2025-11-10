const express = require("express")
const router = express.Router()
const Result = require('../helper/results')
const inventoryController = require('../controller/inventory')
const stripeController = require('../controller/stripe')
const services = require("../model/services")
const { UniqueNumberId } = require('unique-string-generator');
const {checkPermissions} = require('../auth')
const testController = require("../controller/test")
const multer = require('multer')
const upload = multer()
const https = require('https')


// router.use(checkPermissions("user"));

// a simple test route
router.get('/test', checkPermissions("user"),async (req, res) => {
    const result = new Result()
    try{
        result.setSuccessMessage("Test Pass!!!")
        res.status(result.code).send(result)
    }catch(err) {
        console.log(err)
    }
})

// stripe
router.post('/create-payment-intent', stripeController.createPaymentIntent)
router.post('/webhook', express.raw({type: 'application/json'}), stripeController.stripeEndpoint)

// stripe - customize
router.post('/create-customized-product', stripeController.createCustomizedProduct)

router.post('/create-checkout-session', stripeController.createCheckoutSession)
router.post('/create-portal-session', stripeController.createPortalSession)

router.post('/create-stripe-customer', stripeController.createStripeCustomer)
router.post('/create-stripe-subscription', stripeController.createStripeSubscription)

// add item test
router.post('/inventory/add', inventoryController.testAddItem)
router.delete('/inventory/clean', inventoryController.testCleanInventory)

// router.get

router.get('/s3List', testController.s3List)

router.get('/login', testController.loginPage)


// Wechat
// 点击授权后重定向url地址
const redirectUrl = "/v2/claclaws/test/getUserInfo"
// const host = "http://127.0.0.1:8080"
const host = "https://wadxafb8vc.execute-api.ca-central-1.amazonaws.com/dev"

// 微信授权api, 接口返回code，点击授权后跳转到重定向地址并带上code参数
// let authorizeUrl = `https://open.weixin.qq.com/connect/oauth2/authorize?appid=${process.env.APP_ID}&redirect_uri=` + `${host}${redirectUrl}&response_type=code&scope=snsapi_userinfo&state=STATE#wechat_redirect`
// let test = `https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx520c15f417810387&redirect_uri=https%3A%2F%2Fchong.qq.com%2Fphp%2Findex.php%3Fd%3D%26c%3DwxAdapter%26m%3DmobileDeal%26showwxpaytitle%3D1%26vb2ctag%3D4_2030_5_1194_60&response_type=code&scope=snsapi_base&state=123#wechat_redirect`

let encodedRedirectUrl = encodeURIComponent(`${host}${redirectUrl}`)
let authorizeUrl = `https://open.weixin.qq.com/connect/oauth2/authorize?appid=${process.env.APP_ID}&redirect_uri=` + `${encodedRedirectUrl}&response_type=code&scope=snsapi_userinfo&state=STATE#wechat_redirect`

router.get("/auth", function(req, res) {
    // console.log("authorize url check ===> ", authorizeUrl)
    res.writeHead(302, {
        'Location': authorizeUrl
    })
    res.end()
})

// 通过拿到的 code 和 appID、app_secret 获取 access_token 和 open_ID
function getAccessToken(code) {
    return new Promise((resolve, reject) => {
        let getAccessUrl = `https://api.weixin.qq.com/sns/oauth2/access_token?appid=` + `${process.env.APP_ID}&secret=${process.env.APP_SECRET}&code=${code}&grant_type=authorization_code`
        https.get(getAccessUrl, res => {
            let resText = ""
            res.on('data', (d) => {
                resText += d
            })
            res.on('end', () => {
                let resObj = JSON.parse(resText)
                resolve(resObj)
            })
        }).on('error', (e) => {
            console.log(e)
        })
    })
}

// 通过上一步获取的 access_token 和 open_id 获取 userInfo 用户信息
function getUserInfo(access_token, open_id) {
    return new Promise((resolve, reject) => {
        let getUserUrl = `https://api.weixin.qq.com/sns/userinfo?access_token=${access_token}&openid=${open_id}&lang=zh_CN`
        https.get(getUserUrl, (res) => {
            let resText = ""
            res.on('data', (d) => {
                resText += d
            })
            res.on("end", () => {
                let userObj = JSON.parse(resText)
                resolve(userObj)
            })
        }).on('error', (e) => {
            console.log(e)
        })
    })
}

async function wxAuth (req, res) {
    // 解析 querystring 获取 url 中的 code 值
    let code = req.query.code
    // 通过拿到的 code 和 appID, app_secret 获取返回信息
    let resObj = await getAccessToken(code)
    // 解析得到 access_token 和 open_id
    let access_token = resObj.access_token
    let open_id = resObj.openid
    // 通过上一步获取 access_token 和 open_id 获取 userInfo 用户信息
    let userObj = await getUserInfo(access_token, open_id)
    console.log(userObj)
    res.render('userInfo/userInfo.ejs', {user: userObj})
}

router.get("/getUserInfo", async function(req, res) {
    await wxAuth(req, res)
})

// use google login





module.exports = router