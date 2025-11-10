
const { SendEmailCommand } = require('@aws-sdk/client-ses');
const { sesClient } = require('../config/awsConfig');

const CLog = require('../helper/appHelper')

const sesClientInstance = sesClient()

const mailSender = async () => {
 
  try {
    const data = await sesClientInstance.send(new SendEmailCommand({
      Destination: {
        /* required */
        CcAddresses: [
          /* more items */
        ],
        ToAddresses: [
          "jawe980315@gmail.com",
          "jurong@claclaws.com",
          "lu@claclaws.com"
          /* more To-email addresses */
        ],
      },
      Message: {
        /* required */
        Body: {
          /* required */
          Html: {
            Charset: "UTF-8",
            Data: `
                  <html>
                  <head>
                  <title>Your Token</title>
                  
                  <style>h1{color:#f00; text-align:center; width: 50%;white-space:  break-spaces  }</style>


                  <style>h2{color:pink;margin-left:100px; margin-right: 100px; font-size: 10px}</style>

                  <style>h3{color:pink;width: 50px; white-space: break-spaces}</style>

                  <style>h7{margin: auto, margin-left: 200px}</style>

                  <style>img{margin: auto, margin-left: 200px}</style>




                  

                  </head>

                  <body>


                  <table style="border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;min-width: 200px;Margin: 0 auto;background-color: #ffffff;width:100%" cellpadding="0" cellspacing="0">
                  <tbody>
                  <tr style="vertical-align: top">
                    <td style="word-break: break-word;border-collapse: collapse !important;vertical-align: top">
                    <!--[if (mso)|(IE)]><table width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr><td align="center" style="background-color: #ffffff;"><![endif]-->
                    
                
                <div class="u-row-container" style="padding: 0px;background-color: transparent">
                  <div class="u-row" style="Margin: 0 auto;min-width: 320px;max-width: 550px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: blue;">
                    <div style="border-collapse: collapse;display: table;width: 100%;background-image: url('https://www.w3schools.com/images/img_kai_down_generic_160.png');background-repeat: repeat;background-position: center top;background-color: transparent;">
                      <!--[if (mso)|(IE)]><table width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding: 0px;background-color: transparent;" align="center"><table cellpadding="0" cellspacing="0" border="0" style="width:550px;"><tr style="background-image: url('https://www.w3schools.com/images/img_kai_down_generic_160.png');background-repeat: repeat;background-position: center top;background-color: blue;"><![endif]-->
                      
                <!--[if (mso)|(IE)]><td align="center" width="534" style="width: 534px;padding: 0px; border-radius: 10%" valign="top"><![endif]-->
                <div class="u-col u-col-100" style="max-width: 320px;min-width: 550px;display: table-cell;vertical-align: top;">
                  <div style="width: 100% !important;">
                  <!--[if (!mso)&(!IE)]><!--><div style="padding: 0px; border-radius: 10px"><!--<![endif]-->
                
                <table style="font-family:'Montserrat',sans-serif;" role="presentation" cellpadding="0" cellspacing="0" width="100%" border="0";>
                  <tbody>
                    <tr>
                      <td style="overflow-wrap:break-word;word-break:break-word;padding:42px;font-family:'Montserrat',sans-serif;" align="left">
                        
                  <table height="0px" align="center" border="0" cellpadding="0" cellspacing="0" width="1%" style="border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid blue;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%">
                    <tbody>
                      <tr style="vertical-align: top">
                        <td style="word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%">
                          <span>&#160;</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                
                      </td>
                    </tr>
                  </tbody>
                </table>
                       <h1>Hello -variable-name-:</h1>
                       <h1>
                        Your Device Validation Token is 
                      </h1>

                  <div>


                  <h7>
                  <img src="https://www.w3schools.com/images/img_kai_down_generic_160.png" alt="Girl in a jacket" width="200" height="300">
                  </h7>

                  <br/>
                  <br/>
                  <br/>
                  <br/>
                  <br/>
                  <br/>

                   </div>
                  </body>
                  </html>`,
          },
          Text: {
            Charset: "UTF-8",
            Data: `<html><head><title>Your Token</title><style>h1{color:#f00;}</style></head><body><h1>
                  Hello ,</h1><div>Your Device Validation Token is<br/>
                  Simply copy this token and paste it into the device validation input field.</div></body></html>`,
          },


        },
        Subject: {
          Charset: "UTF-8",
          Data: "SEND OTP VERIFICATION",
        },
      },
      Source: "community@clashoftheclaws.com",
      ReplyToAddresses: [
        /* more items */
      ],
    }))
    CLog.ok("Success, sent")
  } catch (err) {
    CLog.bad("Error sent email: ", err)
  }
}

module.exports = mailSender;