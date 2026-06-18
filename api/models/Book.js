import { Schema, model } from "mongoose";
const bookSchema = new Schema({
    originalName: { type: String, required: true, trim: true },
    storageName: { type: String, required: true },
    course: { type: Schema.Types.ObjectId, ref: "Course", required: true },
    fileUrl: { type: String, required: true },
}, {
    timestamps: true,
});
export default model("Book", bookSchema);
//# sourceMappingURL=Book.js.map