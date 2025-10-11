import { cleanEnv, str, port } from "envalid";

export default cleanEnv(process.env, {
    PORT: port({ default: 5000 }),
    NODE_ENV: str({ choices: ["development", "production", "test"] }),
    API_URL: str(),
    DATABASE_URL: str(),
    JWT_SECRET: str(),
    JWT_EXPIRES_IN: str({ default: "7d" }),
    CORS_ORIGIN: str(),
});
