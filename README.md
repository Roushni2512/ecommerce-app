# LuxeShop E-Commerce Platform

A comprehensive e-commerce solution featuring a modern, responsive frontend built with Next.js and a robust backend API powered by NestJS.

## 🚀 Project Structure

The project is organized into two main directories:

- **`ecommerce-frontend`**: The user interface application.
- **`ecommerce-backend`**: The RESTful API and database management system.

## 🛠️ Tech Stack

### Frontend
- **Framework:** [Next.js 16](https://nextjs.org/)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **State Management:** React Context (Auth, Cart)
- **HTTP Client:** Axios

### Backend
- **Framework:** [NestJS](https://nestjs.com/)
- **Language:** TypeScript
- **Database:** PostgreSQL (with TypeORM)
- **Authentication:** Passport.js & JWT

## ✨ Features

- **User Authentication:** Secure Login and Registration functionality.
- **Product Catalog:** Browse products with categories and search.
- **Shopping Cart:** Real-time cart management.
- **Checkout Process:** integrated checkout flow.
- **Order Management:** View order history (for users) and manage orders.
- **Admin Dashboard:** specialized interface for product and order management (`/admin`).

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [PostgreSQL](https://www.postgresql.org/)

## ⚡ Getting Started

### 1. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd ecommerce-backend
npm install
```

Start the backend server:

```bash
npm run start:dev
```
> The backend server will start on **http://localhost:8000**

### 2. Frontend Setup

Open a new terminal, navigate to the frontend directory, and install dependencies:

```bash
cd ecommerce-frontend
npm install
```

Start the frontend development server:

```bash
npm run dev
```
> The frontend application will run on **http://localhost:3000**

## 🔗 Environment Variables

Ensure you create a `.env` file in the `ecommerce-backend` directory with your database credentials and JWT secret.

Example `ecommerce-backend/.env`:
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=yourpassword
DB_NAME=ecommerce
JWT_SECRET=your_jwt_secret
```

## 🧪 Running Tests

**Backend Tests:**
```bash
cd ecommerce-backend
npm run test
```

## 📄 License

This project is licensed under the UNLICENSED license.
