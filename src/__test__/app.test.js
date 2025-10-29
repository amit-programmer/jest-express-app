const request = require("supertest");
const app = require("../app");

describe("GET /", ()=>{
    it("should return welcome message", async ()=>{
        const res = await request(app).get("/");
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty("message", "Welcome to the Home Page");
    });
});


describe("POST /api/auth/register", ()=>{
    it("should register a new user", async ()=>{
        const userData = {
            username: "testuser",
            email: "testuser@example.com",
            password: "password123"
        };
        const res = await request(app).post("/api/auth/register").send(userData);
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty("message", "User registered successfully");
        expect(res.body).toHaveProperty("user");
        expect(res.body.user).toHaveProperty("username", userData.username);
        expect(res.body.user).toHaveProperty("email", userData.email);
    });
});
