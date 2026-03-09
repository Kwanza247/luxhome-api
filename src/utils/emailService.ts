import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.MAILTRAP_HOST,
  port: Number(process.env.MAILTRAP_PORT),
  secure: false,
  auth: {
    user: process.env.MAILTRAP_USER,
    pass: process.env.MAILTRAP_PASS,
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.error("Mailtrap connection error:", error);
  } else {
    console.log("Mailtrap SMTP ready");
  }
});

export const sendVerificationCode = async (email: string, code: string) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Your LuxHomes Verification Code",
      html: `
        <h2>Welcome to LuxHomes!</h2>
        <p>Your verification code is: <strong>${code}</strong></p>
        <p>This code expires in 10 minutes.</p>
      `,
      text: `Your verification code is: ${code}. Expires in 10 minutes.`,
    });
    console.log(`Verification email sent to ${email}`);
  } catch (err) {
    console.error("Failed to send verification email:", err);
    throw err;
  }
};

export const sendPasswordResetLink = async (
  email: string,
  resetLink: string,
) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Reset Your LuxHomes Password",
      html: `
        <h2>Password Reset Request</h2>
        <p>Click the link below to reset your password:</p>
        <a href="${resetLink}">Reset Password</a>
        <p>This link expires in 1 hour.</p>
      `,
      text: `Reset your password here: ${resetLink}. Expires in 1 hour.`,
    });
    console.log(`Reset link sent to ${email}`);
  } catch (err) {
    console.error("Failed to send reset email:", err);
    throw err;
  }
};
