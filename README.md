# Student Management REST API

## Project Overview

The Student Management REST API is a backend application developed using Node.js, Express.js and MySQL.

It provides RESTful API endpoints to perform CRUD operations on student records.

## Technologies Used

- Node.js
- Express.js
- MySQL
- MySQL2
- Postman
- JavaScript

## Features

- Register new students
- Retrieve all students
- Retrieve individual student details
- Update student information
- Delete student records
- MySQL database integration
- Input validation
- Error handling

## Project Structure

```text
Student-Management-REST-API/
├── config/
├── controllers/
├── routes/
├── .env
├── .gitignore
├── README.md
├── server.js
└── package.json
```

## Installation

1. Clone the repository.

2. Install dependencies:

   npm install

3. Create a MySQL database named:

   student_management

4. Create the students table.

5. Configure your `.env` file with your MySQL credentials.

6. Start the development server:

   npm run dev

## Environment Variables

Configure the following variables in `.env`:

PORT=5000

DB_HOST=localhost

DB_USER=root

DB_PASSWORD=your_password

DB_NAME=student_management

DB_PORT=3306

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/students | Register student |
| GET | /api/students | Retrieve all students |
| GET | /api/students/:id | Retrieve student by ID |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |

## API Testing

All API endpoints can be tested using Postman.

## Learning Outcomes

- Understanding REST API architecture
- Backend development using Node.js
- Express.js routing and controllers
- MySQL database connectivity
- CRUD operations
- API testing using Postman
- Git and GitHub version control

## Author

BASA BALA ATHUL YAGNESH

B.Tech – Computer Science and Engineering (AI & ML)