# 05-fiftgh Backend

This is a Node.js + Express + MongoDB backend for a task management application.

## Features
- User registration and login
- JWT-based authentication with cookies
- Task creation, update, and retrieval
- MongoDB connection via Mongoose

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Cookie Parser
- dotenv

## Prerequisites
- Node.js installed
- MongoDB running locally or a MongoDB Atlas connection string

## Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the project root and add:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```

## Run the Project
```bash
npm run dev
```

The server will start on the port defined in `.env` or `3000` by default.

## API Endpoints

### User Routes
- POST `/api/v1/users/register-user`
- POST `/api/v1/users/login-user`

### Task Routes
- POST `/api/v1/task/create-task`
- PUT `/api/v1/task/update-task/:taskId`
- GET `/api/v1/task/get-all-tasks`

## Notes
- Authentication is required for task routes.
- The task routes use a login token stored in cookies.
