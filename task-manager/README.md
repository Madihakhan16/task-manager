# 🚀 Full Stack Task Manager

A clean and minimal full-stack Task Manager application built using React, Node.js, Express, and MySQL.
This project demonstrates REST API integration, database persistence, and a structured full-stack architecture.



Features

* Create new tasks
* View all tasks
* Mark tasks as complete
* Delete tasks
* Persistent storage using MySQL
* Clean and responsive UI



Tech Stack

Frontend:

React
Axios

Backend:

Node.js
Express.js

Database:

MySQL



 Architecture Overview

The application follows a client-server architecture:

React frontend communicates with backend via REST APIs
Express server handles API requests and business logic
MySQL database stores task data persistently



Project Structure

task-manager/
│
├── client/        # React frontend
├── server/        # Node.js backend
│   ├── db.js      # Database connection
│   ├── server.js  # API routes
│
└── README.md



⚙️ Setup Instructions

1. Clone the repository

git clone <https://github.com/Madihakhan16/task-manager>
cd task-manager



2. Setup Backend

cd server
npm install

Create a MySQL database:

CREATE DATABASE task_manager;

USE task_manager;

CREATE TABLE tasks (
id INT AUTO_INCREMENT PRIMARY KEY,
title VARCHAR(255) NOT NULL,
completed BOOLEAN DEFAULT FALSE,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

Update your database credentials in `db.js`:

const db = mysql.createConnection({
host: "localhost",
user: "root",
password: "your_password",
database: "task_manager"
});

Run backend:

npx nodemon server.js



3. Setup Frontend

cd client
npm install
npm start



API Endpoints

POST /tasks → Create a task
GET /tasks → Get all tasks
PATCH /tasks/:id → Mark task complete
DELETE /tasks/:id → Delete task


 Key Highlights

Implemented full CRUD functionality using REST APIs
Integrated MySQL for persistent data storage
Used parameterized queries to prevent SQL injection
Built a clean and minimal UI for better user experience
Structured codebase for scalability and readability



Future Improvements

 Add user authentication
 Add task deadlines and priorities
 Deploy backend and frontend
 Add Docker support



 Author

Madiha Khan



Conclusion

This project demonstrates my ability to design and build a full-stack application with clean architecture, database integration, and user-focused UI.
