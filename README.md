# Microservice-based Application with Dynamic Form Builder

## Overview

This project is a full-stack application built as part of a technical assessment.

The backend consists of two NestJS microservices that communicate with each other to manage products and orders. The frontend is built with Next.js and dynamically renders form fields based on a JSON configuration.

---

## Tech Stack

### Backend

- NestJS
- TypeScript
- Prisma ORM
- SQLite
- REST APIs
- Axios (Microservice communication)

### Frontend

- Next.js 15
- React
- TypeScript
- Material UI
- React Hook Form

---

# Project Structure

```
Microservice-Assignment
│
├── backend
│   ├── product-service
│   └── order-service
│
└── frontend
```

---

# Backend Features

## Product Service

- Create Product
- Get All Products
- Get Product By ID
- Update Product
- Delete Product

### Product Schema

```
Product
-------
id
name
description
price
quantity
createdAt
updatedAt
```

---

## Order Service

- Create Order
- Get All Orders
- Get Order By ID
- Update Order
- Delete Order

### Order Schema

```
Order
-----
id
productId
quantity
totalAmount
createdAt
updatedAt
```

---

## Microservice Communication

The Order Service communicates with the Product Service using REST APIs.

Workflow:

1. Fetch product details
2. Validate stock availability
3. Create order
4. Update product inventory
5. Return created order

---

## Additional Backend Features

- Prisma ORM
- DTO Validation
- Global Validation Pipe
- Centralized Exception Handling
- Environment Variable Configuration
- Logging
- Modular Architecture

---

# Frontend Features

- Dynamic Form Rendering
- Material UI Components
- React Hook Form Validation
- Responsive Layout
- Local Storage Persistence
- JSON Driven Form Configuration

Supported field types:

- TEXT
- LIST (Dropdown)
- RADIO

The UI automatically changes when the JSON configuration changes.

Examples:

- Change field label
- Make fields required/optional
- Switch between Dropdown and Radio
- Modify default values

No code changes are required.

---

# Running the Project

## Backend

### Product Service

```bash
cd backend/product-service

npm install

npx prisma migrate dev

npm run start:dev
```

Runs on:

```
http://localhost:3000
```

---

### Order Service

```bash
cd backend/order-service

npm install

npx prisma migrate dev

npm run start:dev
```

Runs on:

```
http://localhost:3001
```

---

# Frontend

```bash
cd frontend

npm install

npm run dev
```

Runs on:

```
http://localhost:3002
```

(or the default Next.js port shown in the terminal)

---

# API Endpoints

## Product Service

| Method | Endpoint      |
| ------ | ------------- |
| GET    | /products     |
| GET    | /products/:id |
| POST   | /products     |
| PATCH  | /products/:id |
| DELETE | /products/:id |

---

## Order Service

| Method | Endpoint    |
| ------ | ----------- |
| GET    | /orders     |
| GET    | /orders/:id |
| POST   | /orders     |
| PATCH  | /orders/:id |
| DELETE | /orders/:id |

---

# Design Decisions

- Microservice architecture with separated responsibilities.
- Environment variables for service configuration.
- Prisma ORM for database operations.
- DTO-based validation.
- Modular NestJS architecture.
- Dynamic frontend rendering driven entirely by JSON configuration.
- Local Storage used to simulate persistence as permitted by the assignment.

---

# Assignment Requirements Covered

## Backend

- NestJS Microservices
- Product Management CRUD
- Order Management CRUD
- Inter-service communication
- Product lookup while creating orders
- Retrieve orders with associated product information

## Frontend

- Signup Form
- Dynamic JSON-driven fields
- React Hook Form validation
- Material UI
- Responsive UI
- Local Storage persistence

---

# Future Improvements

- Connect frontend directly to backend APIs
- JWT Authentication
- Docker Compose
- Swagger API Documentation
- gRPC-based microservice communication
- Unit and Integration Tests
- CI/CD Pipeline

---

# Author

Bhushan Marathe
