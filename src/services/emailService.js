const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async (
  recipient,
  subject,
  message
) => {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: recipient,
    subject,
    text: message,
  });
};

module.exports = {
  sendEmail,
};