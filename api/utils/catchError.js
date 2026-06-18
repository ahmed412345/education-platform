const wrapperFun = (func) => (req, res, next) => func(req, res, next).catch(next);
export { wrapperFun };
//# sourceMappingURL=catchError.js.map