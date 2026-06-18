import nodemailer from "nodemailer";
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});
export async function sendEmailOtp(to, otpCode) {
    const mailOptions = {
        from: `"Your App Name" <${process.env.EMAIL_USER}>`,
        to: to,
        subject: "Verification Code - Verify Your Account",
        html: `
            <div style="font-family: sans-serif; text-align: center; padding: 20px; border: 1px solid #eee;">
                <h2>Welcome!</h2>
                <p>Please use the following code to verify your account:</p>
                <h1 style="color: #4CAF50; letter-spacing: 5px;">${otpCode}</h1>
                <p>This code is valid for 15 minutes.</p>
                <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
                <small style="color: #888;">If you didn't request this, please ignore this email.</small>
            </div>
        `,
    };
    try {
        const info = await transporter.sendMail(mailOptions);
        console.log("✅ Email sent successfully: " + info.messageId);
        return info;
    }
    catch (error) {
        console.error("❌ Error sending email:", error);
        throw error;
    }
}
//# sourceMappingURL=whatsappClient.js.map