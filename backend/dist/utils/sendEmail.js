import * as nodemailer from "nodemailer";
import * as dotenv from "dotenv";
dotenv.config();
/**
 * Sends a 6-digit OTP to a specified receiver
 * @param receiverEmail - The email address of the user
 * @param otp - The one-time password to send
 */
export async function sendOTPMail(receiverEmail, otp) {
    // 1. Create the transporter
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS, // Use your 16-character App Password
        },
    });
    // 2. Setup email data
    const mailOptions = {
        from: `"Auth Team" <${process.env.EMAIL_USER}>`,
        to: receiverEmail,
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
    // 3. Send the email
    try {
        const info = await transporter.sendMail(mailOptions);
        console.log(`OTP sent to ${receiverEmail}: ${info.response}`);
    }
    catch (error) {
        console.error("Error sending OTP email:", error);
        throw error; // Rethrow to handle it in the calling function
    }
}
// Example usage:
// const userEmail = "harshkumarking22@gmail.com";
// const generatedOTP = Math.floor(100000 + Math.random() * 900000); // Generates 6-digit number
// sendOTPMail(userEmail, generatedOTP)
//   .then(() => console.log("Process complete."))
//   .catch((err) => console.error("Failed to send OTP."));
export default sendOTPMail;
//# sourceMappingURL=sendEmail.js.map