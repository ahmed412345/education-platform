import { Router } from "express";
import { getAllLesson, getSpecificLesson, createNewLesson, updateLesson, deleteLesson } from "../controllers/lesson.handler.js";
import { zodValidate } from "../middleware/zod.validation.js";
import { createLessonSchema, updateLessonSchema } from "../validation/lesson.schema.js";
import { isAuth } from "../middleware/isAuth.js";
import { authorization } from "../middleware/authorization.js";
const router = Router();
router.get("/courses/:id/lessons", isAuth, getAllLesson);
router.get("/lessons/:lessonId", isAuth, getSpecificLesson);
router.post("/courses/:id/lessons", isAuth, authorization, zodValidate(createLessonSchema), createNewLesson);
router.patch("/lessons/:lessonId", isAuth, authorization, zodValidate(updateLessonSchema), updateLesson);
router.delete("/lessons/:lessonId", isAuth, authorization, deleteLesson);
export default router;
//# sourceMappingURL=lesson.route.js.map