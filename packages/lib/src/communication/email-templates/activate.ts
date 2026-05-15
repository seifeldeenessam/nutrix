export function activateEmailTemplate(otp: string) {
	return `
		<!DOCTYPE html>
		<html lang="en">
		<head>
		  <meta charset="UTF-8">
		  <meta name="viewport" content="width=device-width, initial-scale=1.0">
		  <title>Email Verification</title>
		  <style>
		    body {
		      margin: 0;
		      padding: 0;
		      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
		      background-color: #f5f5f5;
		    }
		    .email-container {
		      max-width: 600px;
		      margin: 0 auto;
		      background-color: #ffffff;
		    }
		    .header {
		      padding: 40px 40px 20px;
		      text-align: center;
		    }
		    .logo {
		      font-size: 28px;
		      font-weight: 700;
		      color: #1a1a1a;
		      margin: 0;
		    }
		    .content {
		      padding: 20px 40px 40px;
		    }
		    .greeting {
		      font-size: 16px;
		      color: #1a1a1a;
		      margin: 0 0 20px;
		    }
		    .message {
		      font-size: 14px;
		      color: #666666;
		      line-height: 1.6;
		      margin: 0 0 30px;
		    }
		    .otp-container {
		      background-color: #f8f9fa;
		      border-radius: 8px;
		      padding: 30px;
		      text-align: center;
		      margin: 0 0 30px;
		    }
		    .otp-label {
		      font-size: 12px;
		      color: #666666;
		      text-transform: uppercase;
		      letter-spacing: 1px;
		      margin: 0 0 10px;
		    }
		    .otp-code {
		      font-size: 36px;
		      font-weight: 700;
		      color: #1a1a1a;
		      letter-spacing: 8px;
		      margin: 0;
		      font-family: 'Courier New', monospace;
		    }
		    .expiry {
		      font-size: 13px;
		      color: #999999;
		      margin: 15px 0 0;
		    }
		    .warning {
		      background-color: #fff3cd;
		      border-left: 4px solid #ffc107;
		      padding: 15px;
		      margin: 0 0 30px;
		      border-radius: 4px;
		    }
		    .warning-text {
		      font-size: 13px;
		      color: #856404;
		      margin: 0;
		    }
		    .footer {
		      padding: 30px 40px;
		      background-color: #f8f9fa;
		      text-align: center;
		    }
		    .footer-text {
		      font-size: 12px;
		      color: #999999;
		      margin: 0 0 10px;
		      line-height: 1.5;
		    }
		    .footer-link {
		      color: #666666;
		      text-decoration: none;
		    }
		  </style>
		</head>
		<body>
		  <div class="email-container">
		    <!-- Header -->
		    <div class="header">
		      <h1 class="logo">Noot</h1>
		    </div>

		    <!-- Content -->
		    <div class="content">
		      <p class="greeting">Hello,</p>

		      <p class="message">
		        We received a request to verify your email address. Use the code below to complete your verification:
		      </p>

		      <!-- OTP Code -->
		      <div class="otp-container">
		        <p class="otp-label">Verification Code</p>
		        <p class="otp-code">${otp}</p>
		        <p class="expiry">This code expires in 15 minutes</p>
		      </div>

		      <!-- Warning -->
		      <div class="warning">
		        <p class="warning-text">
		          <strong>Security Notice:</strong> If you didn't request this code, please ignore this email or contact our support team if you have concerns about your account security.
		        </p>
		      </div>

		      <p class="message">
		        For your security, never share this code with anyone, including Noot staff.
		      </p>
		    </div>

		    <!-- Footer -->
		    <div class="footer">
		      <p class="footer-text">
		        This is an automated message from Noot. Please do not reply to this email.
		      </p>
		      <p class="footer-text">
		        <a href="https://noot.ae" class="footer-link">noot.ae</a> •
		        <a href="https://noot.ae/support" class="footer-link">Support</a> •
		        <a href="https://noot.ae/privacy" class="footer-link">Privacy Policy</a>
		      </p>
		    </div>
		  </div>
		</body>
		</html>
	`;
}
