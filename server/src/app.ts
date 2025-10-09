import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import env from "./config/env";
import { errorHandler, NotFoundError } from "./middleware/errors";
import { apiLimiter } from "./middleware/rateLimiter";
import { corsOptions } from "./config/cors";
import authRouter from "./routes/auth.routes";
import userRouter from "./routes/user.routes";

export const app = express();

app.use(helmet());
app.use(cors(corsOptions));
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

const API_PREFIX = "/memories/v1";

app.use(API_PREFIX, apiLimiter);

app.get("/memories/health", (req, res) => {
    res.json({
        status: "OK",
        timestamp: new Date().toISOString(),
        environment: env.NODE_ENV,
        uptime: process.uptime(),
    });
});

app.use(`${API_PREFIX}/auth`, authRouter);
app.use(`${API_PREFIX}/users`, userRouter);

app.use(API_PREFIX, (req, res, next) => {
    next(new NotFoundError(`API endpoint ${req.originalUrl} not found`));
});

app.use("/memories", (req, res, next) => {
    next(new NotFoundError("Endpoint not found"));
});

app.use(errorHandler);
