import jwt from "jsonwebtoken";
import { wrapperFun } from "../utils/catchError.js";
import { AppError } from "../utils/appErorr.js";
export const isAuth = wrapperFun(async (req, res, next) => {
    const token = req.cookies?.token;
    const secret = process.env.JWT_SECRET;
    if (!token) {
        throw new AppError("Please register or login first", 401, true);
    }
    if (!secret) {
        throw new AppError("Internal Server Error: JWT Secret is missing", 500, false);
    }
    try {
        const payload = jwt.verify(token, secret);
        req.user = payload;
        return next();
    }
    catch (error) {
        throw new AppError("Invalid token", 401, true);
    }
});
//# sourceMappingURL=isAuth.js.map