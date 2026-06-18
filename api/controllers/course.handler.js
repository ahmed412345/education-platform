import { wrapperFun } from "../utils/catchError.js";
import { AppError } from "../utils/appErorr.js";
import Course from "../models/Course.js";
import { isValidObjectId, Types } from "mongoose";
import Lesson from "../models/Lesson.js";
import Book from "../models/Book.js";
import { isThisCourseAvailable } from "../utils/isCourseAva.js";
import User from "../models/User.js";
import { getSupabase } from "../config/connectSupabase.js";
export const getAllCourse = wrapperFun(async (req, res) => {
    const { userId, role } = req.user;
    const allCourses = await Course.find({}).sort({ order: 1 }).lean();
    if (role === "admin") {
        return res.status(200).json({
            status: "success",
            results: allCourses.length,
            data: allCourses,
        });
    }
    const userData = await User.findById(userId).select("courses").lean();
    const subscribedSet = new Set(userData?.courses?.map(id => id.toString()));
    const modifiedCourses = allCourses.map((course) => {
        const isSubscribed = subscribedSet.has(course._id.toString());
        const isFree = course.price === 0;
        if (!isSubscribed && !isFree) {
            const { playlistId, ...rest } = course;
            return rest;
        }
        return course;
    });
    res.status(200).json({
        status: "success",
        results: modifiedCourses.length,
        data: modifiedCourses,
    });
});
export const getSpecificCourse = wrapperFun(async (req, res) => {
    const courseId = new Types.ObjectId(req.params.id);
    if (!isValidObjectId(courseId)) {
        throw new AppError("Invalid course ID", 400, true);
    }
    const { userId, role } = req.user;
    await isThisCourseAvailable(courseId, userId, role);
    const specificCourse = await Course.findById(courseId);
    if (!specificCourse)
        throw new AppError("This course does not exist", 404, true);
    res.status(200).json({
        status: "success",
        data: specificCourse,
    });
});
export const createNewCourse = wrapperFun(async (req, res) => {
    const body = req.body;
    const isExist = await Course.findOne({ title: body.title });
    if (isExist)
        throw new AppError("the title is already exist please choose another one", 400, true);
    const result = await Course.create({
        ...body,
    });
    res.status(201).json(result);
});
export const updateCourse = wrapperFun(async (req, res) => {
    const courseId = req.params.id;
    if (!isValidObjectId(courseId)) {
        throw new AppError("Invalid course ID", 400, true);
    }
    const body = req.body;
    if (body.title) {
        const isExist = await Course.findOne({ title: body.title });
        if (isExist)
            throw new AppError("the title is already exist please choose another one", 400, true);
    }
    const specificCourse = await Course.findByIdAndUpdate(courseId, body, { new: true });
    if (!specificCourse)
        throw new AppError("This course does not exist", 404, true);
    res.status(200).json(specificCourse);
});
export const deleteCourse = wrapperFun(async (req, res) => {
    const courseId = req.params.id;
    if (!isValidObjectId(courseId)) {
        throw new AppError("Invalid course ID", 400, true);
    }
    const bucketName = process.env.BUCKET_NAME;
    if (!bucketName) {
        throw new AppError("BUCKET_NAME is not defined in environment variables", 500, false);
    }
    const books = await Book.find({ course: courseId }).select("fileUrl");
    if (books.length > 0) {
        const supabase = getSupabase();
        const pathsToDelete = books
            .map(book => {
            if (!book.fileUrl)
                return null;
            const parts = book.fileUrl.split(`/storage/v1/object/public/${bucketName}/`);
            return parts.length > 1 ? parts[1] : null;
        })
            .filter((path) => path !== null);
        if (pathsToDelete.length > 0) {
            const { error } = await supabase.storage.from(bucketName).remove(pathsToDelete);
            if (error) {
                throw new AppError(`Supabase Storage Error: ${error.message}`, 500, true);
            }
        }
    }
    const specificCourse = await Course.findByIdAndDelete(courseId);
    if (!specificCourse) {
        throw new AppError("This course does not exist", 404, true);
    }
    await Promise.all([Book.deleteMany({ course: courseId }), Lesson.deleteMany({ course: courseId })]);
    res.sendStatus(204);
});
//# sourceMappingURL=course.handler.js.map