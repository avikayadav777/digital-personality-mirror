const nodemailer = require("nodemailer");
const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, NODE_ENV } = require("../config/env");

function getTransporter() {
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

async function sendPasswordResetEmail({ to, resetToken, expiresAt, resetUrl }) {
  const transporter = getTransporter();
  const text = [
    "Digital Personality Mirror password reset",
    "",
    `Reset link: ${resetUrl}`,
    "",
    `Fallback reset token: ${resetToken}`,
    `Expires at: ${new Date(expiresAt).toISOString()}`,
    "",
    "If you did not request this, ignore this message.",
  ].join("\n");

  if (!transporter) {
    if (NODE_ENV !== "production") {
      console.log(`[DEV EMAIL] To: ${to} | Reset token: ${resetToken} | Expires: ${expiresAt}`);
    }
    return;
  }

  await transporter.sendMail({
    from: SMTP_FROM,
    to,
    subject: "Reset your Digital Personality Mirror password",
    text,
  });
}

module.exports = { sendPasswordResetEmail };
