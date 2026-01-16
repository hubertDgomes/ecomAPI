const nodemailer = require("nodemailer");
require('dotenv').config()


const emailVarification = async (email , name) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    port: 587,
    secure: false,
    auth: {
      user: `${process.env.EMAIL}`,
      pass: `${process.env.GMAIL_PASSWORD}`,
    },
  });

  const info = await transporter.sendMail({
    from: 'Hubert D. Gomes',
    to: email,
    subject: "Hello ✔",
    text: "Hello world?",
    html: `
    <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Email Verification</title>
</head>

<body style="margin:0; padding:0; background-color:#f4f6f8; font-family:Arial, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding:40px 0;">

        <!-- Main Container -->
        <table width="100%" max-width="500px" cellpadding="0" cellspacing="0"
          style="background:#ffffff; border-radius:8px; box-shadow:0 4px 12px rgba(0,0,0,0.1);">

          <!-- Header -->
          <tr>
            <td style="background:#2563eb; padding:20px; text-align:center; border-radius:8px 8px 0 0;">
              <h1 style="color:#ffffff; margin:0; font-size:22px;">
                Verify Your Email
              </h1>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding:30px; color:#333333;">
              <p style="font-size:16px; margin-bottom:10px;">
                Hi <strong>${name}</strong>,
              </p>

              <p style="font-size:15px; line-height:1.6;">
                Thank you for creating an account. Please confirm your email address by clicking the button below.
              </p>

              <!-- Button -->
              <div style="text-align:center; margin:30px 0;">
                <a href="{{verificationLink}}"
                  style="
                    background:#2563eb;
                    color:#ffffff;
                    padding:14px 28px;
                    text-decoration:none;
                    font-size:16px;
                    border-radius:6px;
                    display:inline-block;
                  ">
                  Verify Email
                </a>
              </div>

              <p style="font-size:14px; color:#666;">
                If you didn’t create this account, you can safely ignore this email.
              </p>

              <p style="font-size:14px; color:#666;">
                This link will expire in 24 hours.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f1f5f9; padding:15px; text-align:center; border-radius:0 0 8px 8px;">
              <p style="font-size:12px; color:#777; margin:0;">
                © 2026 Your Company. All rights reserved.
              </p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>

    `, 
  });
};

module.exports = emailVarification;
