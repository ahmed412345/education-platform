// add .env to env
import dotenv from "dotenv";
dotenv.config();

import cookieParser from "cookie-parser";
import express from "express";
import mongoConnect from "./config/connectDB.js";

// الـ Routers
import courseRouter from "./routes/course.route.js";
import lessonRouter from "./routes/lesson.route.js";
import bookRouter from "./routes/book.route.js";
import userRouter from "./routes/user.route.js";
import meRouter from "./routes/me.route.js";
import managementRouter from "./routes/userM.route.js";
import youtubeRouter from "./routes/youtube.route.js";

// الـ Middlewares
import errorMiddleware from "./middleware/error.js";

const app = express();

app.use(cookieParser());
app.use(express.json());

// تشغيل الـ Routes
app.use("/api", courseRouter);
app.use("/api", lessonRouter);
app.use("/api", bookRouter);
app.use("/api", userRouter);
app.use("/api", meRouter);
app.use("/api", managementRouter);
app.use("/api", youtubeRouter);

// الـ Error Middleware يكون في النهاية دائماً
app.use(errorMiddleware);

// الاتصال بقاعدة البيانات مباشرة
mongoConnect()
    .then(() => console.log("Database connected successfully"))
    .catch((err) => console.error("Database connection error:", err));

// هذا السطر هو الأهم لـ Vercel ليقوم بتشغيل التطبيق كـ Function واحدة
export default app;
