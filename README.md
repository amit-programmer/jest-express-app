
# 🧪 Express App with Jest & Supertest Testing

This project demonstrates how to set up a simple **Express.js** server and test it using **Jest** and **Supertest**.  
It includes both a GET and POST route, and example test cases that verify the functionality of each endpoint.


## 📦 Git Repository

Clone this repository to your local machine using:

```bash
git clone https://github.com/amit-programmer/jest-express-app.git
````



---

## 🚀 Project Structure

```
├── app.js
├── __test__/
│   └── app.test.js
├── package.json
└── server.js 
```

---

## 🧰 Technologies & Dependencies

| Package Name             | Type           | Description                                                |
| ------------------------ | -------------- | ---------------------------------------------------------- |
| **express**              | Dependency     | Web framework for creating APIs and handling HTTP requests |
| **jest**                 | Dev Dependency | JavaScript testing framework maintained by Facebook        |
| **supertest**            | Dev Dependency | HTTP assertion library for testing Express apps            |
| **nodemon** *(optional)* | Dev Dependency | Automatically restarts the server during development       |

---

## ⚙️ Installation

Run the following commands step-by-step:

```bash
# Clone the repository
git clone https://github.com/amit-programmer/jest-express-app.git

# Navigate into the project directory
cd jest-express-app

# Install all required dependencies
npm install
```

---

## 🧩 Scripts

The `package.json` file includes the following scripts:

| Command       | Description                                        |
| ------------- | -------------------------------------------------- |
| `npm start`   | Starts the app using `server.js`                   |
| `npm run dev` | Starts the app in development mode using `nodemon` |
| `npm test`    | Runs all test cases using Jest                     |

---

## 📝 API Endpoints

### 1️⃣ GET `/`

**Description:** Returns a welcome message.
**Response:**

```json
{
  "message": "Welcome to the Home Page"
}
```

---

### 2️⃣ POST `/api/auth/register`

**Description:** Accepts user registration data (username, email, password) and returns a success message.
**Request Body:**

```json
{
  "username": "testuser",
  "email": "testuser@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "message": "User registered successfully",
  "user": {
    "username": "testuser",
    "email": "testuser@example.com"
  }
}
```

---

## 🧪 Testing

### 📂 File: `__test__/app.test.js`

This file uses **Supertest** and **Jest** to verify API endpoints.

Run all tests with:

```bash
npm test
```

**Example Tests:**

* ✅ Test for GET `/` route
* ✅ Test for POST `/api/auth/register` route

Each test checks:

* HTTP status codes
* Response body structure
* Data returned by the API

---

## 📘 Understanding `app.js` Comments

At the bottom of `app.js`, several testing-related terms are explained:

| Term                      | Meaning                                                                           |
| ------------------------- | --------------------------------------------------------------------------------- |
| **mongodb-memory-server** | Creates an in-memory MongoDB instance for testing (useful for integration tests). |
| **beforeAll**             | Runs **once before all tests** in a test suite (used for setup).                  |
| **afterAll**              | Runs **once after all tests** (used for cleanup).                                 |
| **beforeEach**            | Runs **before every individual test** (reset or prepare data).                    |
| **afterEach**             | Runs **after every individual test** (cleanup after each test).                   |
| **supertest**             | A Node.js library for testing HTTP servers (makes API calls to test endpoints).   |
| **jest**                  | A JavaScript testing framework for running and managing test suites.              |

---

## 💡 Important Notes

* Make sure your routes are correctly exported using `module.exports = app;`
* Jest automatically detects test files under the `__test__` folder or files ending with `.test.js`
* When testing APIs, you don’t need to run the actual server — `supertest` handles it internally
* If you use MongoDB in the future, **mongodb-memory-server** can help you run tests without connecting to a real database

---

## 🧑‍💻 Author

**amit-programmer**

🌐 [Your GitHub Profile](https://github.com/amit-programmmer)
