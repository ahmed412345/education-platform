import jwt from "jsonwebtoken";
import { wrapperFun } from "../utils/catchError.js";
import { AppError } from "../utils/appErorr.js";
export const authorization = wrapperFun(async (req, res, next) => {
    const { role } = req.user;
    if (!role || role !== "admin")
        throw new AppError("you don't have permission", 403, true);
    next();
});
//# sourceMappingURL=authorization.js.map