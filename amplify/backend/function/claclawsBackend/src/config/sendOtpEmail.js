
const { SendEmailCommand } = require('@aws-sdk/client-ses');
const { sesClient } = require('./awsConfig');

const CLog = require('../helper/appHelper')

const sesClientInstance = sesClient()

const sendOtpEmail = async ( receiverEmail,otp) => {
 
  try {
    const data = await sesClientInstance.send(new SendEmailCommand({
      Destination: {
        /* required */
        CcAddresses: [
          /* more items */
        ],
        ToAddresses: [
          receiverEmail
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
            <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
            <html dir="ltr" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office" lang="en">
             <head>
              <meta charset="UTF-8">
              <meta content="width=device-width, initial-scale=1" name="viewport">
              <meta name="x-apple-disable-message-reformatting">
              <meta http-equiv="X-UA-Compatible" content="IE=edge">
              <meta content="telephone=no" name="format-detection">
              <title>OTP Verification Email</title><!--[if (mso 16)]>
                <style type="text/css">
                a {text-decoration: none;}
                </style>
                <![endif]--><!--[if gte mso 9]><style>sup { font-size: 100% !important; }</style><![endif]--><!--[if gte mso 9]>
            <xml>
                <o:OfficeDocumentSettings>
                <o:AllowPNG></o:AllowPNG>
                <o:PixelsPerInch>96</o:PixelsPerInch>
                </o:OfficeDocumentSettings>
            </xml>
            <![endif]-->
              <style type="text/css">
            #outlook a {
              padding:0;
            }
            .es-button {
              mso-style-priority:100!important;
              text-decoration:none!important;
            }
            a[x-apple-data-detectors] {
              color:inherit!important;
              text-decoration:none!important;
              font-size:inherit!important;
              font-family:inherit!important;
              font-weight:inherit!important;
              line-height:inherit!important;
            }
            .es-desk-hidden {
              display:none;
              float:left;
              overflow:hidden;
              width:0;
              max-height:0;
              line-height:0;
              mso-hide:all;
            }
            @media only screen and (max-width:600px) {p, ul li, ol li, a { line-height:150%!important } h1, h2, h3, h1 a, h2 a, h3 a { line-height:120% } h1 { font-size:36px!important; text-align:left } h2 { font-size:26px!important; text-align:left } h3 { font-size:20px!important; text-align:left } .es-header-body h1 a, .es-content-body h1 a, .es-footer-body h1 a { font-size:36px!important; text-align:left } .es-header-body h2 a, .es-content-body h2 a, .es-footer-body h2 a { font-size:26px!important; text-align:left } .es-header-body h3 a, .es-content-body h3 a, .es-footer-body h3 a { font-size:20px!important; text-align:left } .es-menu td a { font-size:12px!important } .es-header-body p, .es-header-body ul li, .es-header-body ol li, .es-header-body a { font-size:14px!important } .es-content-body p, .es-content-body ul li, .es-content-body ol li, .es-content-body a { font-size:16px!important } .es-footer-body p, .es-footer-body ul li, .es-footer-body ol li, .es-footer-body a { font-size:14px!important } .es-infoblock p, .es-infoblock ul li, .es-infoblock ol li, .es-infoblock a { font-size:12px!important } *[class="gmail-fix"] { display:none!important } .es-m-txt-c, .es-m-txt-c h1, .es-m-txt-c h2, .es-m-txt-c h3 { text-align:center!important } .es-m-txt-r, .es-m-txt-r h1, .es-m-txt-r h2, .es-m-txt-r h3 { text-align:right!important } .es-m-txt-l, .es-m-txt-l h1, .es-m-txt-l h2, .es-m-txt-l h3 { text-align:left!important } .es-m-txt-r img, .es-m-txt-c img, .es-m-txt-l img { display:inline!important } .es-button-border { display:inline-block!important } a.es-button, button.es-button { font-size:20px!important; display:inline-block!important } .es-adaptive table, .es-left, .es-right { width:100%!important } .es-content table, .es-header table, .es-footer table, .es-content, .es-footer, .es-header { width:100%!important; max-width:600px!important } .es-adapt-td { display:block!important; width:100%!important } .adapt-img { width:100%!important; height:auto!important } .es-m-p0 { padding:0!important } .es-m-p0r { padding-right:0!important } .es-m-p0l { padding-left:0!important } .es-m-p0t { padding-top:0!important } .es-m-p0b { padding-bottom:0!important } .es-m-p20b { padding-bottom:20px!important } .es-mobile-hidden, .es-hidden { display:none!important } tr.es-desk-hidden, td.es-desk-hidden, table.es-desk-hidden { width:auto!important; overflow:visible!important; float:none!important; max-height:inherit!important; line-height:inherit!important } tr.es-desk-hidden { display:table-row!important } table.es-desk-hidden { display:table!important } td.es-desk-menu-hidden { display:table-cell!important } .es-menu td { width:1%!important } table.es-table-not-adapt, .esd-block-html table { width:auto!important } table.es-social { display:inline-block!important } table.es-social td { display:inline-block!important } .es-m-p5 { padding:5px!important } .es-m-p5t { padding-top:5px!important } .es-m-p5b { padding-bottom:5px!important } .es-m-p5r { padding-right:5px!important } .es-m-p5l { padding-left:5px!important } .es-m-p10 { padding:10px!important } .es-m-p10t { padding-top:10px!important } .es-m-p10b { padding-bottom:10px!important } .es-m-p10r { padding-right:10px!important } .es-m-p10l { padding-left:10px!important } .es-m-p15 { padding:15px!important } .es-m-p15t { padding-top:15px!important } .es-m-p15b { padding-bottom:15px!important } .es-m-p15r { padding-right:15px!important } .es-m-p15l { padding-left:15px!important } .es-m-p20 { padding:20px!important } .es-m-p20t { padding-top:20px!important } .es-m-p20r { padding-right:20px!important } .es-m-p20l { padding-left:20px!important } .es-m-p25 { padding:25px!important } .es-m-p25t { padding-top:25px!important } .es-m-p25b { padding-bottom:25px!important } .es-m-p25r { padding-right:25px!important } .es-m-p25l { padding-left:25px!important } .es-m-p30 { padding:30px!important } .es-m-p30t { padding-top:30px!important } .es-m-p30b { padding-bottom:30px!important } .es-m-p30r { padding-right:30px!important } .es-m-p30l { padding-left:30px!important } .es-m-p35 { padding:35px!important } .es-m-p35t { padding-top:35px!important } .es-m-p35b { padding-bottom:35px!important } .es-m-p35r { padding-right:35px!important } .es-m-p35l { padding-left:35px!important } .es-m-p40 { padding:40px!important } .es-m-p40t { padding-top:40px!important } .es-m-p40b { padding-bottom:40px!important } .es-m-p40r { padding-right:40px!important } .es-m-p40l { padding-left:40px!important } .es-desk-hidden { display:table-row!important; width:auto!important; overflow:visible!important; max-height:inherit!important } .h-auto { height:auto!important } }
            .review-form2 *:focus {
                    outline: none;
                }
                .review-form2 button {
                    cursor: pointer;
                }
                .review-form2 amp-selector {
                    text-align: center;
                    width: 100%;
                }
                .review-form2 amp-selector div {
                    font-weight: bold;
                    display: inline-block;
                    width: 24px;
                    height: 26px;
                    background: #FEFEFF;
                    color: black;
                    border: 1px solid #cccccc;
                    margin: 5px 6px 0 0;
                    text-align: center;
                    padding: 5px;
                    line-height: 25px;
                    border-radius: 5px;
                    font-size: 16px;
                }
                .review-form2 amp-selector [option][selected],
                .review-form2 amp-selector [option]:hover {
                    outline: none;
                    background-color: #892CDC;
                    border-color: #892CDC;
                }
                .review-form2 .hidden_input {
                    width: 0px;
                    height: 0px;
                    opacity: 0;
                    position: absolute;
                    top: 15px;
                    left: 60px;
                }
                .review-form2.amp-form-submit-success .hide {
                    display: none;
                }
                .review-form2 .review {
                    width: 100%;
                    display: flex;
                    align-items: center;
                    padding-bottom: 15px;
                }
                .review-form2 textarea {
                    width: 100%;
                    padding: 10px;
                    box-sizing: border-box;
                }
                .review-form2 div[submit-error],
                .review-form2 div[submit-success] {
                    padding: 30px 0;
                }
                @media only screen and (max-width: 600px) {
                    .review-form2 .review {
                        display: block;
                        text-align: center;
                    }
                }
            .review-form5 *:focus {
                    outline: none;
                }
                .review-form5 button {
                    cursor: pointer;
                }
                .review-form5 .review {
                    margin: 0 auto;
                    text-align: center;
                    max-width: 500px;
                }
                .review-form5 amp-selector {
                    text-align: center;
                    width: 100%;
                    padding-bottom: 15px;
                }
                .review-form5 amp-selector>div {
                    display: inline-block;
                    color: #000000;
                    text-align: center;
                    line-height: 25px;
                    font-size: 16px;
                    padding: 8px;
                }
                .review-form5 amp-selector [option] amp-img {
                    border: 3px solid #ffffff;
                }
                .review-form5 amp-selector [option][selected] amp-img,
                .review-form5 amp-selector [option]:hover amp-img {
                    outline: none;
                    border-color: #aaaaaa;
                    border-radius: 50%
                }
                .review-form5 amp-selector [option][selected],
                .review-form5 amp-selector [option]:hover {
                    outline: none;
                    border: 0;
                }
                .review-form5 .hidden_input {
                    width: 0px;
                    height: 0px;
                    opacity: 0;
                    position: absolute;
                    top: 15px;
                    left: 60px;
                }
                .review-form5.amp-form-submit-success .hide {
                    display: none;
                }
                .review-form5 textarea {
                    width: 100%;
                    padding: 10px;
                    box-sizing: border-box;
                }
                .review-form5 div[submit-error] {
                    padding: 30px 0;
                }
                .review-form5 div[submit-success] {
                    padding: 20px 0 30px;
                }
                @media only screen and (max-width: 600px) {
                    .review-form5 amp-selector>div {
                        padding: 8px 0;
                    }
                }
            </style>
             </head>
             <body style="width:100%;font-family:arial, 'helvetica neue', helvetica, sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;padding:0;Margin:0">
              <div dir="ltr" class="es-wrapper-color" lang="en" style="background-color:#FAFAFA"><!--[if gte mso 9]>
                  <v:background xmlns:v="urn:schemas-microsoft-com:vml" fill="t">
                    <v:fill type="tile" color="#fafafa"></v:fill>
                  </v:background>
                <![endif]-->
               <table class="es-wrapper" width="100%" cellspacing="0" cellpadding="0" role="none" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;padding:0;Margin:0;width:100%;height:100%;background-repeat:repeat;background-position:center top;background-color:#FAFAFA">
                 <tr>
                  <td valign="top" style="padding:0;Margin:0">
                   <table cellpadding="0" cellspacing="0" class="es-content" align="center" role="none" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
                     <tr>
                      <td align="center" style="padding:0;Margin:0">
                       <table bgcolor="#ffffff" class="es-content-body" align="center" cellpadding="0" cellspacing="0" role="none" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
                         <tr>
                          <td align="left" style="Margin:0;padding-left:20px;padding-right:20px;padding-top:30px;padding-bottom:30px">
                           <table cellpadding="0" cellspacing="0" width="100%" role="none" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                             <tr>
                              <td align="center" valign="top" style="padding:0;Margin:0;width:560px">
                               <table cellpadding="0" cellspacing="0" width="100%" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                                 <tr>
                                  <td align="center" style="padding:0;Margin:0;padding-top:10px;padding-bottom:10px;font-size:0px"><img src="https://ebexxfc.stripocdn.email/content/guids/CABINET_4c61b1acd97e32f6bd05f279029984e493297bfac31832202e21314f993bd7cc/images/logo_8qn.png" alt style="display:block;border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic" width="50"></td>
                                 </tr>
                                 <tr>
                                  <td align="center" style="padding:0;Margin:0;padding-top:10px;padding-bottom:10px;font-size:0px"><img src="https://ebexxfc.stripocdn.email/content/guids/CABINET_4c61b1acd97e32f6bd05f279029984e493297bfac31832202e21314f993bd7cc/images/banner_image.png" alt style="display:block;border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic" width="560"></td>
                                 </tr>
                                 <tr>
                                  <td align="left" class="es-m-txt-c" style="padding:0;Margin:0;padding-bottom:10px"><h1 style="Margin:0;line-height:24px;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:24px;font-style:normal;font-weight:bold;color:#333333">Dear Customer,</h1></td>
                                 </tr>
                                 <tr>
                                  <td align="left" class="es-m-p0r" style="padding:0;Margin:0;padding-top:5px;padding-bottom:5px;padding-right:40px"><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333;font-size:14px">Here is your One Time Password (OTP).</p></td>
                                 </tr>
                                 <tr>
                                  <td align="left" class="es-m-p0r" style="padding:0;Margin:0;padding-top:5px;padding-bottom:5px;padding-right:40px"><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333;font-size:14px">Please enter this code to verify your email address for Clash of the Claws</p></td>
                                 </tr>

   <tr>
                                  <td align="left" style="padding:0;Margin:0">
                                   <form class="review-form2" method="post" action-xhr="https://amp.stripo.email/v1/form/qvkc/test1">
                                    <input type="hidden" name="user_email" value="%EMAIL|%">
                                    <div class="hide">
                                     <div class="review" style="position:relative; font-weight: bolder; text-align: center; font-size: 40px">
                                      <amp-selector layout="container" on="select:AMP.setState({recommendationItem1form2: event.targetOption})">

                                      ${otp}

                    
                                      </amp-selector>
                                     </div>
                                    </div>
                                   </form>
                                   </td>
                                 </tr>

                                 <tr>
                                  <td align="left" class="es-m-p0r" style="padding:0;Margin:0;padding-top:5px;padding-bottom:5px;padding-right:40px"><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333;font-size:14px">OTP will expire in <strong>5 minutes.</strong></p><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333;font-size:14px"><strong></strong><br></p><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333;font-size:14px"><strong></strong><br></p></td>
                                 </tr>
                              
                                 <tr>
                                  <td align="left" class="es-m-p0r" style="padding:0;Margin:0;padding-top:5px;padding-bottom:5px;padding-right:40px"><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333;font-size:14px">Best Regards,</p></td>
                                 </tr>
                                 <tr>
                                  <td align="left" class="es-m-p0r" style="padding:0;Margin:0;padding-top:5px;padding-bottom:5px;padding-right:40px"><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#ba23d5;font-size:14px">Clash of the Claws team.</p><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#ba23d5;font-size:14px"><br></p><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#ba23d5;font-size:14px"><br></p></td>
                                 </tr>
                             

                              
                            
                                 <tr>
                                  <td align="center" class="es-m-p0r" style="padding:0;Margin:0;padding-top:15px;padding-bottom:15px;padding-right:40px"><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:15px;color:#333333;font-size:10px">@ 2023 Clash of the Claws. All rights reserved.</p></td>
                                 </tr>
                                 <tr>
                                  <td align="center" class="es-m-p0r" style="padding:0;Margin:0;padding-top:5px;padding-bottom:15px;padding-right:40px"><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:15px;color:#333333;font-size:10px">You are receiving this mail because you registered to join the Clash of the Claws platform as a user</p><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:15px;color:#333333;font-size:10px">or a creator. This also shows that you agree to our Terms of use and Privacy Policies. If you no</p><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:15px;color:#333333;font-size:10px">longer want to receive mails from use, click the unsubscribe link below to unsubscribe.</p></td>
                                 </tr>
                                 <tr>
                                  <td class="es-m-txt-c" align="center" style="padding:0;Margin:0">
                                  <p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:15px;color:#333333;font-size:10px">
                                  <a target="_blank" href="" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#000001;font-size:10px">
                                  Privacy policy</a>&nbsp; &nbsp;&nbsp;

                                  <a target="_blank" href="" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#000001;font-size:10px">
                                  Terms of service</a>&nbsp; &nbsp;&nbsp;

                                  <a target="_blank" href="" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#000001;font-size:10px">
                                  Help center</a>&nbsp; &nbsp;&nbsp;

                                  <a target="_blank" href="" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#000001;font-size:10px">
                                  Unsubscribe</a>&nbsp; &nbsp;&nbsp;
                                  
                                  
                               
                                  </p>
                                  </td>
                                 </tr>
                                 <tr>
                                  <td align="center" class="es-m-p0r es-m-p0l" style="Margin:0;padding-top:5px;padding-bottom:5px;padding-left:40px;padding-right:40px"><p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333;font-size:14px"><br></p></td>
                                 </tr>
                               </table></td>
                             </tr>
                           </table></td>
                         </tr>
                         <tr>
                          <td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
                           <table cellpadding="0" cellspacing="0" width="100%" role="none" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                             <tr>
                              <td align="center" valign="top" style="padding:0;Margin:0;width:560px">
                               <table cellpadding="0" cellspacing="0" width="100%" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                                 <tr>
                                  <td style="padding:0;Margin:0">
                                   <form id="feedback_form" method="post" action-xhr="https://stripo.email/amp/v1/api/public/feedback">
                                    <div style="padding-bottom:20px;text-align:center"></div>
                                   </form></td>
                                 </tr>
                               </table></td>
                             </tr>
                           </table></td>
                         </tr>
                       </table></td>
                     </tr>
                   </table></td>
                 </tr>
               </table>
              </div>
             </body>
            </html>
            
            `
            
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
      Source: "support@clashoftheclaws.com",
      ReplyToAddresses: [
        /* more items */
      ],
    }))
    CLog.ok("Success, sent")
  } catch (err) {
    CLog.bad("Error sent email: ", err)
  }
}

module.exports = sendOtpEmail;