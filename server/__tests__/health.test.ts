import request from "supertest";
import { app } from "../src/app";

describe("Health check endpoint", () => {
    it("should return status 200", async () => {
        const res = await request(app).get("/memories/health");
        expect(res.status).toBe(200);
    });
});
