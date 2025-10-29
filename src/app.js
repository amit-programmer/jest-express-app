const express = require("express");


const app = express();
app.use(express.json());


app.get("/", (req, res)=>{
    res.status(200).send({
        message: "Welcome to the Home Page"
    })
});


app.post("/api/auth/register", (req, res)=>{
    const {username, email, password} = req.body;

    res.status(201).send({
        message: "User registered successfully",
        user: {username, email}
    });
});


module.exports = app;




// mongodb-memory-server  used to create in-memory MongoDB instances for testing purposes.


// beforeAll - runs once before all tests in a test suite

// afterAll - runs once after all tests in a test suite

// beforeEach - runs before each individual test in a test suite

// afterEach - runs after each individual test in a test suite

// supertest - a library for testing Node.js HTTP servers

// jest - a JavaScript testing framework maintained by Facebook