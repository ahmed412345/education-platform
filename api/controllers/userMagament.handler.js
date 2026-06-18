import jwt from "jsonwebtoken";
import { wrapperFun } from "../utils/catchError.js";
import { AppError } from "../utils/appErorr.js";
import User from "../models/User.js";
import { isValidObjectId } from "mongoose";
import Course from "../models/Course.js";
export const getAllUsers = wrapperFun(async (req, res) => {
    const users = await User.find().sort({ createdAt: -1 }).select("_id fullName phoneNumber role isActive courses isBlocked");
    res.status(200).json({
        status: "success",
        data: users,
    });
});
export const updateUser = wrapperFun(async (req, res) => {
    const targetUserId = req.params.id;
    if (!isValidObjectId(targetUserId)) {
        throw new AppError("Invalid User ID", 400, true);
    }
    const { userId: requesterId, role: requesterRole } = req.user;
    if (requesterRole !== "admin" && targetUserId !== requesterId) {
        throw new AppError("You are not authorized to update this user", 403, true);
    }
    const fullName = req.body.fullName;
    if (!fullName || fullName.trim().length < 3) {
        throw new AppError("Full name must be at least 3 characters", 400, true);
    }
    const updates = {
        fullName: fullName.trim(),
    };
    const updatedUser = await User.findByIdAndUpdate(targetUserId, updates, { new: true, runValidators: true }).select("_id fullName phoneNumber role isActive courses");
    if (!updatedUser)
        throw new AppError("User not found", 404, true);
    res.status(200).json({
        status: "success",
        data: updatedUser,
    });
});
export const blockUser = wrapperFun(async (req, res) => {
    const targetUserId = req.params.id;
    if (!isValidObjectId(targetUserId)) {
        throw new AppError("Invalid User ID", 400, true);
    }
    const { userId: requesterId } = req.user;
    if (targetUserId === requesterId) {
        throw new AppError("You cannot block your own account", 400, true);
    }
    const blockUser = await User.findByIdAndUpdate(targetUserId, { isBlocked: true }, { new: true });
    if (!blockUser)
        throw new AppError("User not found", 404, true);
    res.status(200).json({
        status: "success",
        data: "user blocked successfully",
    });
});
export const unblockUser = wrapperFun(async (req, res) => {
    const targetUserId = req.params.id;
    if (!isValidObjectId(targetUserId)) {
        throw new AppError("Invalid User ID", 400, true);
    }
    const blockUser = await User.findByIdAndUpdate(targetUserId, { isBlocked: false }, { new: true });
    if (!blockUser)
        throw new AppError("User not found", 404, true);
    res.status(200).json({
        status: "success",
        data: "user unblocked successfully",
    });
});
export const updateUserEnrollments = wrapperFun(async (req, res) => {
    const { userId, coursesIds } = req.body;
    if (!isValidObjectId(userId) || !Array.isArray(coursesIds)) {
        throw new AppError("Invalid User ID or Courses data format", 400, true);
    }
    const allValidIds = coursesIds.every(id => isValidObjectId(id));
    if (!allValidIds) {
        throw new AppError("One or more Course IDs are invalid", 400, true);
    }
    const existingCoursesCount = await Course.countDocuments({ _id: { $in: coursesIds } });
    if (existingCoursesCount !== coursesIds.length) {
        throw new AppError("Some courses were not found in the database", 404, true);
    }
    const updatedUser = await User.findByIdAndUpdate(userId, { $set: { courses: coursesIds } }, { new: true, runValidators: true }).select("_id fullName courses");
    if (!updatedUser) {
        throw new AppError("User not found", 404, true);
    }
    res.status(200).json({
        status: "success",
        message: "User courses updated successfully",
        data: updatedUser
    });
});
//# sourceMappingURL=userMagament.handler.js.map