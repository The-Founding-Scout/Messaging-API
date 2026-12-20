import { Resend } from "resend";
import { RESEND_API_KEY, EMAIL_FROM } from "@/config/env.js";
import AppError from "@/utils/app-error.js";


const resend = new Resend(RESEND_API_KEY);

export async function sendPasswordResetCode(email: string, code: string) {
  const { error } = await resend.emails.send({
    from: EMAIL_FROM,
    to: email,
    subject: "Password reset code - Messages",
    html: `
      <div>
        <h2>Password reset</h2>
        <p>You requested a password reset. Use the following code:</p>
        <h1>${code}</h1>
        <p>This code expires in 10 minutes.</p>
        <p style="color: red;">If you didn't request this, you can ignore this email.</p>
      </div>
    `,
  });

  if (error) {
    throw new AppError(
      "Failed to send password reset email.",
      500,
    );

  }
}