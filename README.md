# ProSecure Notes API

## 📝 Project Overview
ProSecure Notes API is a **secure backend application** built with **Node.js** and **Express**, providing **user authentication** and **personal note management**.  

This project uses **JSON file storage** instead of a database for simplicity, making it easy to understand and extend.  
It features **JWT authentication** and **bcrypt password hashing** for secure user sessions.

---

## 🛠️ Features

- User registration with email & password  
- User login with **JWT token generation**  
- Secure password hashing using **bcrypt**  
- Protected routes for creating, reading, updating, and deleting notes  
- Notes are **user-specific**  
- Simple JSON file storage (`users.json` and `notes.json`)  
- Input validation and error handling  

---

## 📂 Folder Structure

```text
ProSecure-Notes-API/
├── controllers/
│   ├── auth.js       # User register & login logic
│   └── notes.js      # CRUD operations for notes
├── middleware/
│   └── auth.js       # JWT authentication middleware
├── routes/
│   ├── auth.js       # Auth endpoints
│   └── notes.js      # Notes endpoints
├── storage/
│   ├── users.json    # Stores registered users
│   └── notes.json    # Stores notes
├── .env              # Environment variables
├── package.json
└── server.js         # Main entry point

⚡ Getting Started

Follow these steps to run the ProSecure Notes API locally.

1️⃣ Install Dependencies

```bash
npm install


This will install all required packages:

express – Web framework

bcryptjs – Password hashing

jsonwebtoken – JWT token generation

dotenv – Environment variable management

cors – Enable cross-origin requests

2️⃣ Setup Environment Variables

Create a .env file in the project root and add:

```env
JWT_SECRET=mySuperSecret123!
PORT=5000
USERS_FILE=./storage/users.json
NOTES_FILE=./storage/notes.json


🔒 Tip: Change JWT_SECRET to a strong, unique secret for production.

3️⃣ Start the Server

```bash
npm start


Server will start at: http://localhost:5000

You can now access API endpoints via Postman or any REST client.

📬 API Endpoints
Auth Endpoints
Register a new user

POST /api/auth/register

Body (JSON):

```json
{
  "email": "test@example.com",
  "password": "password123"
}

Login user

POST /api/auth/login

Body (JSON):

```json
{
  "email": "test@example.com",
  "password": "password123"
}


Response:

```json
{
  "token": "<JWT_TOKEN>",
  "user": {
    "email": "test@example.com"
  }
}

Notes Endpoints (Protected – include JWT token in Authorization header)
Create a note

POST /api/notes

Headers:

```makefile
Authorization: Bearer <JWT_TOKEN>


Body (JSON):

```json
{
  "title": "My First Note",
  "content": "This is a secure note."
}

Get all notes

GET /api/notes
Headers:

```makefile
Authorization: Bearer <JWT_TOKEN>

Update a note

PUT /api/notes/:id

Headers:

```makefile
Authorization: Bearer <JWT_TOKEN>


Body (JSON):

```json
{
  "title": "Updated Note",
  "content": "Updated content."
}

Delete a note

DELETE /api/notes/:id

Headers:

```makefile
Authorization: Bearer <JWT_TOKEN>

💻 Testing

Use Postman or any REST client to test all endpoints.
Ensure the server is running and include the JWT token for protected routes.