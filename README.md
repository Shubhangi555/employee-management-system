Employee Management System

A full-stack Employee Management System built using React, TypeScript, Java, Spring Boot, Maven, and PostgreSQL.

The application provides employee management functionality through a React frontend and RESTful APIs powered by Spring Boot.

Features

Employee Management

- Add new employees.
- View employee details.
- Update existing employee information.
- Delete employees.
- View employee records in a paginated table.
- Search and filter employee records.
- Sort employee records.

Department Overview

- Display departments based on employee records.
- View the number of employees in each department.
- View average salary by department.

Dashboard

- View total employee statistics.
- View department statistics.
- View average salary.
- Access employee information.

Backend

- RESTful API architecture.
- Spring Boot application.
- Spring Data JPA for database operations.
- PostgreSQL database integration.
- Hibernate ORM.
- Input validation.
- Global exception handling.
- Pagination and sorting.
- Appropriate HTTP status codes.

Technology Stack

Layer| Technologies
Frontend| React, TypeScript
Styling| Tailwind CSS
Routing| React Router
HTTP Client| Axios
Code Quality| Biome
Backend| Java 21, Spring Boot
Build Tool| Maven
ORM| Hibernate
Data Access| Spring Data JPA
Database| PostgreSQL
Database Hosting| Neon
Version Control| Git, GitHub

Project Structure

employee-management-system/
│
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── EmployeeForm.tsx
│       │   ├── EmployeeDetails.tsx
│       │   └── Sidebar.tsx
│       │
│       ├── pages/
│       │   ├── Dashboard.tsx
│       │   ├── Employees.tsx
│       │   └── Departments.tsx
│       │
│       ├── services/
│       │   ├── api.ts
│       │   └── employeeService.ts
│       │
│       ├── types/
│       │   └── employee.ts
│       │
│       └── App.tsx
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/shubhangi/employee_management_system/
│       │       ├── controller/
│       │       ├── entity/
│       │       ├── repository/
│       │       ├── service/
│       │       └── exception/
│       │
│       └── resources/
│           └── application.yml
│
├── pom.xml
└── README.md

Backend Setup

Prerequisites

- Java 21
- Maven (or the included Maven Wrapper)
- PostgreSQL database

Database Configuration

Configure the following environment variables:

DB_URL=jdbc:postgresql://your-host/your-database?sslmode=require
DB_USERNAME=your-database-username
DB_PASSWORD=your-database-password

Do not commit database credentials or secrets to GitHub.

Run the Backend

From the project root:

./mvnw spring-boot:run

The backend runs on:

http://localhost:8080

Frontend Setup

Navigate to the frontend directory:

cd frontend

Install dependencies:

npm install

Start the development server:

npm run dev

The frontend uses Axios to communicate with the backend REST APIs through the "/api" base path. Ensure the development proxy forwards API requests to the Spring Boot backend.

REST API Documentation

Base URL:

/api/employees

Method| Endpoint| Description
GET| "/api/employees"| Get employees with pagination and sorting
GET| "/api/employees/{id}"| Get employee by ID
POST| "/api/employees"| Create an employee
PUT| "/api/employees/{id}"| Update an employee
DELETE| "/api/employees/{id}"| Delete an employee

Pagination and Sorting

Example:

GET /api/employees?page=0&size=10&sortBy=salary&direction=asc

Supported sorting fields:

- name
- email
- department
- salary

Maximum page size: 100 records.

Employee Data Model

Each employee contains:

Field| Data Type
id| Long
name| String
email| String
department| String
salary| Double

Backend validation ensures required fields and valid email and salary values.

HTTP Status Codes

Status Code| Meaning
200| Request successful
201| Employee created
204| Employee deleted
400| Invalid request or validation error
404| Employee not found

Testing and Code Quality

Backend

Run tests:

./mvnw test

Build the application:

./mvnw clean package

Frontend

Run Biome checks:

npx biome check src

Run TypeScript validation:

npx tsc --noEmit

Create a production build:

npm run build

Architecture

The backend follows a layered architecture:

Controller → Service → Repository → Database

- Controller: Handles HTTP requests and responses.
- Service: Contains business logic.
- Repository: Handles database operations through Spring Data JPA.
- Entity: Represents database records.
- Exception Handler: Handles application and validation errors.

The frontend communicates with the backend using Axios and REST APIs.

Future Enhancements

- Authentication and authorization.
- Role-based access control.
- Dedicated department management.
- Employee profile images.
- Deployment and CI/CD integration.

Author

Shubhangi Bhosale

Full-Stack Developer | React | Java | Spring Boot

GitHub: "Shubhangi555" (https://github.com/Shubhangi555)