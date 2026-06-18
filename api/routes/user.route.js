import { Router } from "express";
import { register, sendOtp, activateAccount, login, logout } from "../controllers/user.handler.js";
import { isAuth } from "../middleware/isAuth.js";
import { preventOtpSpam } from "../middleware/preventOtpSpam.js";
import { registerSchema, loginSchema } from "../validation/user.schema.js";
import { zodValidate } from "../middleware/zod.validation.js";
const router = Router();
router.post("/users/register", zodValidate(registerSchema), register);
router.get("/users/register/activate", isAuth, preventOtpSpam, sendOtp);
router.post("/users/register/activate", isAuth, activateAccount);
router.post("/users/login", zodValidate(loginSchema), login);
router.post("/users/logout", isAuth, logout);
export default router;
//# sourceMappingURL=user.route.js.map