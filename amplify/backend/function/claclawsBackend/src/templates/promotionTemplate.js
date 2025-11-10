module.exports.promotionTemplate = (name) => {
    return `<!DOCTYPE html>
	<html>
	
	<head>
		<meta charset="UTF-8">
		<title>OTP Verification Email</title>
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
				text-align: left;
			}
	
			.logo {
				margin-top: 20px;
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
	
			.highlight {
				font-weight: bold;
			}
		</style>
	
	</head>
	
	<body>
	<div class="container">
			
			<div class="message">Hello Gamer, We have new Announcement on our Website.</div>
			<div class="body">
				<p>Dear ${name},</p>
				<p>Thank you for being part of our community</p>
				<a href="https://www.clashoftheclaws.com/">Click Here to seee latest updates !!</a>
			</div>
			<div class="support">If you have any questions or need assistance, please feel free to reach out to us at <a
					href="mailto:support@clashoftheclaws.com">support@clashoftheclaws.com</a>. We are here to help!</div>
					<a href="#"><img class="logo"
						src="https://claclaws.s3.ca-central-1.amazonaws.com/public/images/logo+with+words.png" alt="ClaClaws Logo" width="200"/></a> 
		</div>
	</body>
	
	</html>`;
};