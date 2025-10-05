import { ZodObject } from "zod";
import { asyncHandler } from "../utils/asyncHandler";

export const validate = (schema: ZodObject) => {
    return asyncHandler(async (req, res, next) => {
        await schema.parseAsync({
            body: req.body,
            query: req.query,
            params: req.params,
        });
        next();
    });
};
