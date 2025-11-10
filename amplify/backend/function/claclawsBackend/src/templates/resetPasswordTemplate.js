module.exports.resetPasswordTemplate = (url) => {
    return `
    <!DOCTYPE html>
    <html>
    
    <head>
        <meta charset="UTF-8">
        <title>Clash of the Claws</title>
        <style>
            body {
                background-color: #ffffff;
                font-family: Arial, sans-serif;
                font-size: 16px;
                line-height: 1.4;
                color: #333333;
                margin: 0;
                padding: 0;                
            }
    
            .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                /* text-align: center; */
            }
    
            .message {
                font-size: 18px;
                font-weight: bold;
                margin-bottom: 20px;
            }
    
            .body {
                font-size: 16px;
                margin-bottom: 20px;
            }
    
            .cta {
                display: inline-block;
                padding: 10px 20px;
                background-color: #FFD60A;
                color: #000000;
                text-decoration: none;
                border-radius: 5px;
                font-size: 16px;
                font-weight: bold;
                margin-top: 20px;
            }
    
            .support {
                font-size: 14px;
                color: #999999;
                margin-top: 20px;
            }
    
            .outer {
                width: 100%;
                /* text-align: center; */
            }
            .highlight {
                width: 300px;
                /* margin: 0 auto; */
            }
            .resetLink {
                display: block;
                width: 100%;
                overflow: auto;
                word-wrap: break-word;
                text-align: center;
            }
        </style>
    
    </head>
    
    <body>
        <div class="container">
            <div class="message">Reset Password Email</div>
            <div class="body">
                <p>Dear User,</p>
                <p>Thank you for registering with Clash of the Claws. To reset your password, please use the following link to reset your password:</p>
                <div class="outer">
                    <!--[if mso]>
                    <table cellspacing="0" cellpadding="0" border="0" align="center">
                      <tr>
                        <td>
                    <![endif]-->
                    <div class="highlight">
                      <a href=${url} class="resetLink">${url}</a>
                    </div>
                    <!--[if mso]>
                        </td>
                      </tr>
                    </table>
                    <![endif]-->
                  </div>
                <p>This link is valid for 1 hour. If you did not request this service, please disregard this email.</p>
            </div>
            <div class="support">If you have any questions or need assistance, please feel free to reach out to us at <a
                    href="mailto:support@clashoftheclaws.com">support@clashoftheclaws.com</a>. We are here to help!
                </div>  
                <br>
                <a href="https://clashoftheclaws.com">
                    <img class="logo" src="https://claclaws.s3.ca-central-1.amazonaws.com/public/images/logo+with+words.png" alt="ClaClaws Logo" width="250" />
                </a>  
                          
        </div>
    </body>
    
    </html>
	`;
};
