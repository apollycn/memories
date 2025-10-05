import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import env from "./config/env";
import { errorHandler, NotFoundError } from "./middleware/errors";
import { apiLimiter } from "./middleware/rateLimiter";
import { corsOptions } from "./config/cors";

export const app = express();

app.use(helmet());
app.use(cors(corsOptions));
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use(apiLimiter);

app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        timestamp: new Date().toISOString(),
        environment: env.NODE_ENV,
        uptime: process.uptime(),
    });
});

app.use("/api", (req, res, next) => {
    next(new NotFoundError(`API endpoint ${req.originalUrl} not found`));
});

app.use((req, res, next) => {
    next(new NotFoundError("Endpoint not found"));
});

app.use(errorHandler);
