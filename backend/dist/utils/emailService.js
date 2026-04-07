import * as nodemailer from "nodemailer";
import * as dotenv from "dotenv";
dotenv.config();
class EmailService {
    transporter;
    constructor() {
        this.transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });
    }
    // Function 1: Handle OTPs
    async sendOTPMail(to, otp) {
        const mailOptions = {
            from: `"Security Team" <${process.env.EMAIL_USER}>`,
            to: to,
            subject: "Your Verification Code",
            text: `Your OTP is: ${otp}. It will expire in 5 minutes.`,
            html: `
            <div style="font-family: Arial, sans-serif; border: 1px solid #ddd; padding: 20px;">
                <h2 style="color: #4CAF50;">Verification Code</h2>
                <p>Hello,</p>
                <p>Your one-time password (OTP) for Reseting Password is:</p>
                <h1 style="background: #f4f4f4; padding: 10px; text-align: center; letter-spacing: 5px;">${otp}</h1>
                <p>Please do not share this code with anyone.</p>
            </div>
        `,
        };
        try {
            const info = await this.transporter.sendMail(mailOptions);
            console.log(`OTP sent to ${to}: ${info.response}`);
        }
        catch (error) {
            console.error("Error sending OTP email:", error);
            throw error; // Rethrow to handle it in the calling function
        }
    }
    // Function 2: Handle Reset Success
    async sendResetSuccessMail(to) {
        const mailOptions = {
            from: `"Security Team" <${process.env.EMAIL_USER}>`,
            to: to,
            subject: "Password Reset Successful",
            html: `<p>Your password has been changed successfully.</p>`,
        };
        try {
            const info = await this.transporter.sendMail(mailOptions);
            console.log(`Message Sent to ${to}: ${info.response}`);
        }
        catch (error) {
            console.error("Error sending OTP email:", error);
            throw error; // Rethrow to handle it in the calling function
        }
        await this.transporter.sendMail(mailOptions);
    }
}
export const emailService = new EmailService();
// import * as nodemailer from "nodemailer";
// import * as dotenv from "dotenv";
// import type { SendMailOptions } from "nodemailer";
// dotenv.config();
// /**
//  * Sends a 6-digit OTP to a specified receiver
//  * @param receiverEmail - The email address of the user
//  * @param otp - The one-time password to send
//  */
// export async function sendOTPMail(
//   receiverEmail: string,
//   otp: string | number,
// ): Promise<void> {
//   // 1. Create the transporter
//   const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS, // Use your 16-character App Password
//     },
//   });
//   // 2. Setup email data
//   const mailOptions: SendMailOptions = {
//     from: `"Auth Team" <${process.env.EMAIL_USER}>`,
//     to: receiverEmail,
//     subject: "Your Verification Code",
//     text: `Your OTP is: ${otp}. It will expire in 5 minutes.`,
//     html: `
//             <div style="font-family: Arial, sans-serif; border: 1px solid #ddd; padding: 20px;">
//                 <h2 style="color: #4CAF50;">Verification Code</h2>
//                 <p>Hello,</p>
//                 <p>Your one-time password (OTP) for Reseting Password is:</p>
//                 <h1 style="background: #f4f4f4; padding: 10px; text-align: center; letter-spacing: 5px;">${otp}</h1>
//                 <p>Please do not share this code with anyone.</p>
//             </div>
//         `,
//   };
//   // 3. Send the email
//   try {
//     const info = await transporter.sendMail(mailOptions);
//     console.log(`OTP sent to ${receiverEmail}: ${info.response}`);
//   } catch (error) {
//     console.error("Error sending OTP email:", error);
//     throw error; // Rethrow to handle it in the calling function
//   }
// }
// Example usage:
// const userEmail = "harshkumarking22@gmail.com";
// const generatedOTP = Math.floor(100000 + Math.random() * 900000); // Generates 6-digit number
// sendOTPMail(userEmail, generatedOTP)
//   .then(() => console.log("Process complete."))
//   .catch((err) => console.error("Failed to send OTP."));
// export default sendOTPMail;
//# sourceMappingURL=emailService.js.map