import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendVerificationCode = async (email: string, code: string) => {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM as string,
      to: [email],
      subject: "Your LuxHomes Verification Code",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; background-color: #f9f9f9;">
          <h2 style="color: #000;">Welcome to LuxHomes!</h2>
          <p>Your verification code is:</p>
          <h1 style="font-size: 48px; letter-spacing: 10px; color: #000; margin: 20px 0;">
            ${code}
          </h1>
          <p>This code expires in <strong>10 minutes</strong>.</p>
          <p style="color: #666;">If you didn't request this code, please ignore this email.</p>
        </div>
      `,
      text: `Your verification code is: ${code}. This code expires in 10 minutes.`,
    });

    if (error) {
      console.error("Resend Error:", error);
      throw new Error(`Failed to send verification email: ${error.message}`);
    }

    console.log(`✅ Verification email sent to ${email} (ID: ${data?.id})`);
  } catch (err: any) {
    console.error("❌ Failed to send verification email:", err.message);
    throw err;
  }
};

export const sendPasswordResetLink = async (
  email: string,
  resetLink: string,
) => {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM as string,
      to: [email],
      subject: "Reset Your LuxHomes Password",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; background-color: #f9f9f9;">
          <h2 style="color: #000;">Password Reset Request</h2>
          <p>Click the button below to reset your password:</p>
          <a href="${resetLink}" 
             style="display: inline-block; margin: 20px 0; padding: 14px 32px; background: #000; color: #fff; text-decoration: none; border-radius: 8px; font-weight: 600;">
            Reset Password
          </a>
          <p>This link expires in <strong>1 hour</strong>.</p>
          <p style="color: #666;">If you didn't request a password reset, please ignore this email.</p>
        </div>
      `,
      text: `Reset your password here: ${resetLink}. This link expires in 1 hour.`,
    });

    if (error) {
      console.error("Resend Error:", error);
      throw new Error(`Failed to send password reset email: ${error.message}`);
    }

    console.log(`✅ Password reset link sent to ${email} (ID: ${data?.id})`);
  } catch (err: any) {
    console.error("❌ Failed to send reset email:", err.message);
    throw err;
  }
};
