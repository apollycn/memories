import dotenv from "dotenv";
import { app } from "./app";
import env from "./config/env";

dotenv.config({
    path: process.env.NODE_ENV === "production" ? ".env.prod" : ".env",
});

const PORT = env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Environment: ${env.NODE_ENV}`);
    console.log(`API URL: ${env.API_URL}`);
});
