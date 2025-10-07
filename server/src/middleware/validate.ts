import { ZodObject } from "zod";
import { asyncHandler } from "../utils/async-handler";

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
