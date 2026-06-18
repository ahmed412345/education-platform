import { AppError } from "../utils/appErorr.js";
const zodValidate = (schema) => {
    return (req, res, next) => {
        const result = schema.safeParse(req.body);
        if (!result.success) {
            const message = result.error.issues
                .map(issue => {
                const field = issue.path.join(".");
                return field ? field + " : " + issue.message : issue.message;
            })
                .join(" | ");
            return next(new AppError(message, 400, true));
        }
        req.body = result.data;
        next();
    };
};
export { zodValidate };
//# sourceMappingURL=zod.validation.js.map