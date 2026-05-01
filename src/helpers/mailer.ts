import nodemailer from 'nodemailer';
import User from "@/models/userModel";
import bcryptjs from 'bcryptjs';

type EmailType = "VERIFY" | "RESET";

export const sendEmail = async({
    email,
    emailType,
    userId,
}: {
    email: string;
    emailType: EmailType;
    userId: string;
}) => {
    try {
        const domain = process.env.DOMAIN;

        if (!domain) {
            throw new Error("DOMAIN is not configured.");
        }

        const hashedToken = await bcryptjs.hash(userId.toString(), 10);
        const actionPath = emailType === "VERIFY" ? "verifyemail" : "reset-password";
        const actionUrl = `${domain}/${actionPath}?token=${encodeURIComponent(hashedToken)}`;

        if (emailType === "VERIFY") {
            await User.findByIdAndUpdate(userId, 
                {verifyToken: hashedToken, verifyTokenExpiry: Date.now() + 3600000})
        } else if (emailType === "RESET"){
            await User.findByIdAndUpdate(userId, 
                {forgotPasswordToken: hashedToken, forgotPasswordTokenExpiry: Date.now() + 3600000})
        }

        if (!process.env.MAILTRAP_USER || !process.env.MAILTRAP_PASS) {
            console.info(`${emailType} email link for ${email}: ${actionUrl}`);
            return { skipped: true, actionUrl };
        }

        const transport = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
              user: process.env.MAILTRAP_USER,
              pass: process.env.MAILTRAP_PASS,
            }
          });


        const mailOptions = {
            from: process.env.MAIL_FROM || 'Auth System <no-reply@example.com>',
            to: email,
            subject: emailType === "VERIFY" ? "Verify your email" : "Reset your password",
            html: `<p>Click <a href="${actionUrl}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
            or copy and paste the link below in your browser. <br> ${actionUrl}
            </p>`
        }

        const mailresponse = await transport.sendMail
        (mailOptions);
        return mailresponse;

    } catch (error) {
        const message = error instanceof Error ? error.message : "Unable to send email.";
        throw new Error(message);
    }
}
