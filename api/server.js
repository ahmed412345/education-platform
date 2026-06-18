//add .env to env
import dotenv from "dotenv";
dotenv.config();

import cookieParser from "cookie-parser";

import express from "express";
const app = express();

import mongoConnect from "./config/connectDB.js"


import courseRouter from "./routes/course.route.js";

import lessonRouter from "./routes/lesson.route.js";

import bookRouter from "./routes/book.route.js";

import userRouter from "./routes/user.route.js";

import meRouter from "./routes/me.route.js";

import managementRouter from "./routes/userM.route.js";

import youtubeRouter from "./routes/youtube.route.js";

import errorMiddleware from "./middleware/error.js";



app.use(cookieParser());

app.use(express.json());

app.use("/api", courseRouter);

app.use("/api", lessonRouter);

app.use("/api", bookRouter);

app.use("/api", userRouter);

app.use("/api", meRouter);

app.use("/api", managementRouter);

app.use("/api", youtubeRouter);

app.use(errorMiddleware);

const startServer = async () => {
    //connect to database
    await mongoConnect();
    app.listen(process.env.PORT || 3000, () => {
        console.log("server is running now at " + process.env.PORT);
    });
};

startServer();
