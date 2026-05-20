const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendOTPEmail = async (toEmail, otp, name) => {
  const mailOptions = {
    from: `"AITD CONNECT" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: 'Verify your AITD CONNECT account',
    html: `
      <h2>Welcome to AITD CONNECT, ${name}!</h2>
      <p>Your verification OTP is:</p>
      <h1 style="color: #1A4E8A; letter-spacing: 8px;">${otp}</h1>
      <p>This OTP is valid for <strong>10 minutes</strong>.</p>
      <p>If you did not register, please ignore this email.</p>
    `
  };

  await transporter.sendMail(mailOptions);
};

module.exports = { sendOTPEmail };