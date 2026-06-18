import Course from "../models/Course.js";
import User from "../models/User.js";
import { AppError } from "./appErorr.js";
export const isThisCourseAvailable = async (courseId, userId, role) => {
    if (role === "admin")
        return;
    const course = await Course.findById(courseId).select("price isActive");
    if (!course) {
        throw new AppError("Course not found", 404, true);
    }
    if (course.price === 0)
        return;
    const user = await User.findById(userId).select("courses").lean();
    const hasAccess = user?.courses?.some(id => id.toString() === courseId.toString());
    if (!hasAccess) {
        throw new AppError("Access denied. Please enroll in this course to view the content.", 403, true);
    }
};
export const canSeeIntro = async (courseId, userId, role) => {
    if (role === "admin")
        return true;
    const course = await Course.findById(courseId).select("price isActive");
    if (!course) {
        throw new AppError("Course not found", 404, true);
    }
    if (course.price === 0)
        return true;
    const user = await User.findById(userId).select("courses").lean();
    const isSubscribed = user?.courses?.some(id => id.toString() === courseId.toString());
    return !!isSubscribed;
};
//# sourceMappingURL=isCourseAva.js.map