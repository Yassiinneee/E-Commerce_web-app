<div align="center">

# 🛍️ Aura Boutique - E-Commerce Web Application

<p align="center">
A modern full-stack  E-commerce platform built with <strong>React, Vite, Express.js, and MongoDB </strong>.
</p>

<p align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?style=for-the-badge&logo=vite)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb)
![JWT](https://img.shields.io/badge/JWT-Authentication-black?style=for-the-badge&logo=jsonwebtokens)
![Google AI](https://img.shields.io/badge/Google-AI-4285F4?style=for-the-badge&logo=google)

</p>

<p align="center">

A complete AI-powered E-Commerce application featuring secure authentication, intelligent shopping assistance, responsive design, MongoDB database integration, and a modern user experience.

</p>

</div>

---

# 📖 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Project Architecture](#-project-architecture)
- [Technology Stack](#-technology-stack)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Installation](#-installation)
- [Running the Application](#-running-the-application)
- [Database](#-database)
- [Authentication Flow](#-authentication-flow)
- [AI Assistant Workflow](#-ai-assistant-workflow)
- [Available Scripts](#-available-scripts)
- [Screenshots](#-screenshots)
- [Future Improvements](#-future-improvements)
- [Developer](#-developer)
- [License](#-license)

---

# 📖 Overview

Aura Boutique is a modern AI-powered full-stack e-commerce application that delivers a seamless online shopping experience.

The application combines a React frontend with an Express.js backend while leveraging MongoDB for persistent storage and Google Generative AI to provide customers with intelligent shopping assistance.

Designed with scalability, responsiveness, and security in mind, the project demonstrates modern full-stack development practices and AI integration.

---

# ✨ Features

## 👤 Authentication

- Secure User Registration
- User Login
- JWT Authentication
- Password Encryption (bcrypt)
- Protected Routes
- Session Management

---

## 🛍️ Shopping Experience

- Browse Products
- Product Details
- Product Categories
- Responsive Product Cards
- Shopping Cart
- Quantity Management
- Remove Products
- Checkout Process

---

## 🤖 AI Shopping Assistant

- Google Generative AI Integration
- Product Recommendations
- Customer Assistance
- Smart Shopping Suggestions
- Interactive AI Chat

---

## 📦 Orders

- Place Orders
- Order Confirmation
- Order History
- Purchase Summary

---

## 🎨 User Interface

- Responsive Layout
- Modern Design
- Hero Banner
- Authentication Modal
- Product Modal
- Shopping Cart Drawer
- Mobile Friendly
- Smooth Animations

---

# 🏗️ Project Architecture

```text
E-Commerce_web-app-main/
│
├── server/
│   ├── db.js
│   ├── models.js
│   └── seedData.js
│
├── src/
│   ├── components/
│   ├── data/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── Screenshots/
│
├── server.js
├── package.json
├── vite.config.js
├── index.html
├── .env
└── README.md
```

---

# 💻 Technology Stack

## Frontend

- React 19
- Vite
- JavaScript
- CSS3
- Lucide React
- Motion

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### Authentication

- JWT
- bcryptjs

### Artificial Intelligence

- Google Generative AI SDK

### Development Tools

- npm
- dotenv

---

# 🚀 Getting Started

## Prerequisites

Before running the project, make sure you have installed:

- Node.js (18+)
- npm
- MongoDB Atlas account
- Google AI Studio API Key

---

# 🔐 Environment Variables

Create a `.env` file in the project root.

```env
MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

GOOGLE_API_KEY=your_google_ai_api_key
```

---

# ⚙️ Installation

## Clone the Repository

```bash
git clone https://github.com/yourusername/Aura-Boutique.git
```

Enter the project folder

```bash
cd Aura-Boutique
```

Install dependencies

```bash
npm install
```

---

# ▶️ Running the Application

Start the development server

```bash
npm run dev
```

Application URL

```
http://localhost:3000
```

Build production version

```bash
npm run build
```

Run production server

```bash
npm start
```

---

# 🗄️ Database

MongoDB Atlas is used to store application data.

Collections include:

- Users
- Products
- Orders

The project uses **Mongoose ODM** for database interactions.

---

# 🔐 Authentication Flow

```text
User
 │
 ▼
Register / Login
 │
 ▼
Express API
 │
 ▼
JWT Token Generated
 │
 ▼
Protected Requests
 │
 ▼
Authorized Resources
```

---

# 🤖 AI Assistant Workflow

```text
Customer Question
        │
        ▼
Google AI API
        │
        ▼
Prompt Processing
        │
        ▼
AI Response
        │
        ▼
Shopping Recommendation
```

---

# 📜 Available Scripts

| Command | Description |
|----------|-------------|
| npm install | Install project dependencies |
| npm run dev | Start development server |
| npm run build | Create production build |
| npm start | Run production server |
| npm run preview | Preview production build |
| npm run lint | Run linter |

---

# 📸 Screenshots

The following screenshots demonstrate the application's key features and user interface.

---

## 🏠 Homepage

> Displays the landing page with the hero section, featured products, navigation bar, and modern responsive design.

```md
![Homepage](Screenshots/homepage.png)
```

---

## 🛍️ Product Catalog

> Browse available products with responsive cards, pricing, descriptions, and shopping options.

```md
![Products](Screenshots/products.png)
```

---

## 📄 Product Details

> Detailed product information including images, pricing, descriptions, and the **Add to Cart** functionality.

```md
![Product Details](Screenshots/product-details.png)
```

---

## 🛒 Shopping Cart

> Manage selected products, update quantities, remove items, and review purchases before checkout.

```md
![Shopping Cart](Screenshots/cart.png)
```

---

## 🔐 User Authentication

> Secure Login and Registration system using JWT authentication.

```md
![Authentication](Screenshots/login.png)
```

---

## 💳 Checkout

> Checkout page allowing customers to complete their purchase.

```md
![Checkout](Screenshots/checkout.png)
```

---

## ✅ Order Confirmation

> Successful order confirmation displayed after completing a purchase.

```md
![Order Confirmation](Screenshots/order-confirmation.png)
```

---

## 🤖 AI Shopping Assistant

> Google AI-powered shopping assistant providing intelligent product recommendations and answering customer questions.

```md
![AI Assistant](Screenshots/ai-assistant.png)
```

---

## 🍃 MongoDB Connection

> Successful backend connection to MongoDB Atlas.

```md
![MongoDB](Screenshots/mongodb-connected.png)
```

---

## 🗃️ Database Collections

> MongoDB collections storing users, products, and order information.

```md
![Database Collections](Screenshots/database-collections.png)
```

---

### Recommended Screenshots Folder

```text
Screenshots/
│
├── homepage.png
├── products.png
├── product-details.png
├── cart.png
├── login.png
├── checkout.png
├── order-confirmation.png
├── ai-assistant.png
├── mongodb-connected.png
└── database-collections.png
```

> **Note:** Replace the image names above with the actual filenames in your `Screenshots` folder if they differ.

---

# 🔒 Security

- JWT Authentication
- Password Hashing using bcrypt
- Protected API Routes
- Environment Variables
- MongoDB Secure Connection
- Secure Authentication Workflow

---

# 🚀 Future Improvements

- Product Search
- Wishlist
- Product Reviews
- Product Ratings
- Coupon System
- Admin Dashboard
- Inventory Management
- Stripe Payment Gateway
- PayPal Integration
- Email Notifications
- Product Filtering
- User Profiles
- Dark Mode
- Analytics Dashboard

---

# 👨‍💻 Developer

**Yassine Kaltoum**

**Software & Network Engineer**

Master's Student in Software Engineering

### Expertise

- Full-Stack Development
- Artificial Intelligence
- Cybersecurity
- Cloud Computing
- Network Engineering

---

# 🤝 Contributing

Contributions are welcome!

If you'd like to improve this project:

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

---

# 📄 License

This project is licensed under the **MIT License**.

You are free to:

- ✅ Use the software commercially
- ✅ Modify the source code
- ✅ Distribute the software
- ✅ Use it privately
- ✅ Sublicense the software

Under the following condition:

- Include the original copyright and license notice in all copies or substantial portions of the software.

See the **LICENSE** file for complete details.

---

<div align="center">

### ⭐ If you found this project helpful, please consider giving it a Star!

Made with ❤️ using **React • Node.js • Express.js • MongoDB **

</div>
