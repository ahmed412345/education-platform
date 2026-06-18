import { wrapperFun } from "../utils/catchError.js";
import otpSchema from "../models/OptSchema.js";
export const preventOtpSpam = wrapperFun(async (req, res, next) => {
    const { userId } = req.user;
    const lastOtp = await otpSchema.findOne({ userId });
    if (!lastOtp) {
        return next();
    }
    const timePassed = Date.now() - lastOtp.createdAt.getTime();
    const cooldown = 2 * 60 * 1000;
    if (timePassed < cooldown) {
        const secondsLeft = Math.ceil((cooldown - timePassed) / 1000);
        return res.status(429).json({
            status: "fail",
            time: secondsLeft,
            message: `Please wait ${secondsLeft} seconds before requesting a new code.`,
        });
    }
    await otpSchema.deleteMany({ userId });
    next();
});
//# sourceMappingURL=preventOtpSpam.js.map