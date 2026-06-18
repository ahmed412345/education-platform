import { wrapperFun } from "../utils/catchError.js";
import { AppError } from "../utils/appErorr.js";
import Lesson from "../models/Lesson.js";
import { isCourseExist } from "../utils/course.helper.js";
import { isValidObjectId } from "mongoose";
import { canSeeIntro, isThisCourseAvailable } from "../utils/isCourseAva.js";
export const getAllLesson = wrapperFun(async (req, res) => {
    const courseId = await isCourseExist(req);
    const { userId, role } = req.user;
    const hasFullAccess = await canSeeIntro(courseId, userId, role);
    let lessons;
    if (hasFullAccess) {
        lessons = await Lesson.find({ course: courseId }).sort({ order: 1 }).select("_id title course order thumbnail duration").lean();
    }
    else {
        lessons = await Lesson.find({ course: courseId })
            .sort({ order: -1 })
            .limit(1)
            .select("_id title course order thumbnail duration")
            .lean();
    }
    res.status(200).json({
        status: "success",
        results: lessons.length,
        data: lessons,
    });
});
export const getSpecificLesson = wrapperFun(async (req, res) => {
    const { lessonId } = req.params;
    if (!isValidObjectId(lessonId)) {
        throw new AppError("Invalid lesson ID format", 400, true);
    }
    const { userId, role } = req.user;
    const specificLesson = await Lesson.findById(lessonId);
    if (!specificLesson)
        throw new AppError("Lesson not found", 404, true);
    const courseId = specificLesson.course;
    const hasFullAccess = await canSeeIntro(courseId, userId, role);
    if (!hasFullAccess) {
        const highestOrderLesson = await Lesson.findOne({ course: courseId }).sort({ order: -1 }).select("_id");
        if (specificLesson._id.toString() !== highestOrderLesson?._id.toString()) {
            throw new AppError("Access denied. Please subscribe to unlock all lessons", 403, true);
        }
    }
    res.status(200).json(specificLesson);
});
export const createNewLesson = wrapperFun(async (req, res) => {
    const body = req.body;
    const courseId = await isCourseExist(req);
    const result = await Lesson.create({
        ...body,
        course: courseId,
    });
    res.status(201).json(result);
});
export const updateLesson = wrapperFun(async (req, res) => {
    const { body } = req;
    const { lessonId } = req.params;
    if (!isValidObjectId(lessonId)) {
        throw new AppError("Invalid course ID", 400, true);
    }
    const specificLesson = await Lesson.findByIdAndUpdate(lessonId, body, { new: true });
    if (!specificLesson)
        throw new AppError("This lesson does not exist", 404, true);
    res.status(200).json(specificLesson);
});
export const deleteLesson = wrapperFun(async (req, res) => {
    const { lessonId } = req.params;
    if (!isValidObjectId(lessonId)) {
        throw new AppError("Invalid course ID", 400, true);
    }
    const specificLesson = await Lesson.findByIdAndDelete(lessonId);
    if (!specificLesson)
        throw new AppError("This lesson does not exist", 404, true);
    res.sendStatus(204);
});
//# sourceMappingURL=lesson.handler.js.map