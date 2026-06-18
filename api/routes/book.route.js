import { Router } from "express";
import { getAllBooks, getSpecificBook, createNewBook, updateBook, deleteBook } from "../controllers/book.handler.js";
import { zodValidate } from "../middleware/zod.validation.js";
import { createBookSchema, updateBookSchema } from "../validation/book.schema.js";
import { isAuth } from "../middleware/isAuth.js";
import { authorization } from "../middleware/authorization.js";
import multer from "multer";
const upload = multer({ storage: multer.memoryStorage() });
const router = Router();
router.get("/courses/:id/books", isAuth, getAllBooks);
router.get("/books/:bookId", isAuth, getSpecificBook);
router.post("/courses/:id/books", isAuth, authorization, upload.single("document"), createNewBook);
router.patch("/books/:bookId", isAuth, authorization, updateBook);
router.delete("/books/:bookId", isAuth, authorization, deleteBook);
export default router;
//# sourceMappingURL=book.route.js.map