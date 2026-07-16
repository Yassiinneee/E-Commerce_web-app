<div align="center">

# 🛍️ Aura Boutique
### AI-Powered Full-Stack E-Commerce Web Application

<p align="center">
An intelligent modern e-commerce platform built with <strong>React, Vite, Node.js, Express, MongoDB, and Google AI</strong>.
</p>

<p align="center">

![License](https://img.shields.io/badge/License-MIT-green.svg)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb)
![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?logo=vite)
![Azure](https://img.shields.io/badge/Deployment-Microsoft_Azure-0078D4?logo=microsoftazure)
![JWT](https://img.shields.io/badge/JWT-Authentication-black?style=for-the-badge&logo=jsonwebtokens)
![Google AI](https://img.shields.io/badge/Google-Gemini_AI-4285F4?logo=google)

</p>

---

</div>

# 📖 Table of Contents

- Project Overview
- Features
- Tech Stack
- System Architecture
- Folder Structure
- Getting Started
- Installation
- Environment Variables
- Running the Application
- AI Assistant
- Authentication
- Database
- Azure Deployment
- Screenshots
- Future Improvements
- Contributing
- License
- Author

---

# 📌 Project Overview

Aura Boutique is a modern AI-powered full-stack e-commerce platform designed to provide users with an intuitive online shopping experience.

The application combines modern frontend technologies with a scalable backend architecture while integrating Google's Generative AI to provide intelligent shopping assistance.

The project demonstrates best practices for building production-ready MERN-style applications including authentication, database integration, shopping cart functionality, AI interaction, and cloud deployment.

---

# ✨ Features

## Shopping

- Product Catalog
- Product Details
- Shopping Cart
- Quantity Management
- Checkout Process
- Order Confirmation

---

## Authentication

- User Registration
- User Login
- Password Encryption (bcrypt)
- JWT Authentication
- Protected User Sessions

---

## AI Assistant

- Google Gemini AI Integration
- Product Recommendations
- Shopping Assistance
- Customer Support
- Intelligent Responses

---

## Backend

- Express REST API
- MongoDB Database
- Mongoose ODM
- Authentication APIs
- Order Management

---

## User Experience

- Responsive Design
- Modern UI
- Interactive Components
- Smooth Navigation
- Mobile Friendly

---

# 🛠 Tech Stack

## Frontend

- React 19
- Vite
- CSS
- Lucide Icons
- Motion

---

## Backend

- Node.js
- Express.js

---

## Database

- MongoDB
- Mongoose

---

## Authentication

- JWT
- bcryptjs

---

## AI

- Google Gemini API

---

## Deployment

- Microsoft Azure

---

# 🏗 System Architecture

```
Client (React + Vite)

        │

        ▼

Express Server (Node.js)

        │

 ┌──────┴─────────┐
 │                │
 ▼                ▼

MongoDB       Google Gemini AI
```

---

# 📂 Project Structure

```
Aura-Boutique/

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
└── README.md
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/your-username/Aura-Boutique.git

cd Aura-Boutique
```

---

# 📦 Installation

Install dependencies

```bash
npm install
```

---

# ⚙ Environment Variables

Create a `.env` file.

```
MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

GOOGLE_API_KEY=your_google_ai_key

PORT=3000
```

---

# ▶ Running the Application

Development

```bash
npm run dev
```

Production Build

```bash
npm run build
```

Run Production

```bash
npm start
```

---

# 🤖 AI Shopping Assistant

Aura Boutique integrates **Google Gemini AI** to provide an intelligent shopping experience.

Capabilities include:

- Product recommendations
- Customer support
- Shopping advice
- Product explanations
- Personalized suggestions

---

# 🔐 Authentication

The project uses JSON Web Tokens for authentication.

Workflow:

```
Register

↓

Login

↓

JWT Generated

↓

Protected Routes

↓

Secure User Session
```

Passwords are securely encrypted using **bcryptjs**.

---

# 🗄 Database

MongoDB stores:

- Users
- Products
- Orders
- Customer Information

Mongoose provides schema validation and simplifies database operations.

---

# ☁ Microsoft Azure Deployment

The application is cloud-ready and successfully deployed using **Microsoft Azure**.

Azure provides:

- Cloud Hosting
- Automatic Deployment
- Continuous Delivery
- Scalability
- Monitoring
- High Availability
- HTTPS Support

Deployment workflow:

```
GitHub Repository

↓

Azure Deployment Center

↓

Build Process

↓

Azure Web App

↓

Production Deployment
```

---

# 📸 Screenshots

## 🏠 Home Page

```
Screenshots/Web-app running on localhost1.png
```

Landing page displaying featured products and navigation.

---

## 🛒 Product Catalog

```
Screenshots/Web-app running on localhost -product.png
```

Displays available products with shopping functionality.

---

## 🤖 AI Assistant

```
Screenshots/Web-app running on localhost-Aura_AI.png
```

Interactive AI assistant powered by Google Gemini.

---

## 🛍 Shopping Experience

```
Screenshots/Web-app running on localhost2.png
```

Browse products and manage shopping cart.

---

## 💳 Checkout

```
Screenshots/payment£confirmation.png
```

Order confirmation after successful checkout.

---

## 🍃 MongoDB Database

```
Screenshots/aura_boutique-database using mongoCompass.png
```

Database connected successfully using MongoDB Compass.

---

## 🔌 Database Connection

```
Screenshots/Connected to MongoDB via Mongoose successfully .png
```

Successful Mongoose connection.

---

## ☁ Azure Deployment Center

```
Azure deployment center.png
```

Microsoft Azure deployment configuration.

---

## 🚀 Azure Live Deployment

```
web-app deployed in Azure .png
```

Application deployed successfully on Azure.

---

## ⚙ GitHub Pages Workflow

```
Pages build and deployment.png
```

Deployment pipeline configuration.

---

# 📈 Future Improvements

- Product Search
- Product Categories
- Wishlist
- User Profiles
- Admin Dashboard
- Inventory Management
- Payment Gateway Integration
- Email Notifications
- Product Reviews
- Dark Mode
- Analytics Dashboard
- Multi-language Support
- Coupons
- Recommendation Engine

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository.

2. Create a feature branch.

```bash
git checkout -b feature/NewFeature
```

3. Commit changes.

```bash
git commit -m "Add New Feature"
```

4. Push branch.

```bash
git push origin feature/NewFeature
```

5. Open a Pull Request.

---

# 📜 License

This project is licensed under the **MIT License**.

See the LICENSE file for details.

---

# 👨‍💻 Author

**Yassine Kalthoum**

Software & Network Engineering

### Expertise

- Full-Stack Development
- Artificial Intelligence
- Cybersecurity
- Cloud Computing
- Network Engineering

---

<div align="center">

### ⭐ If you found this project useful, consider giving it a Star!

Made with ❤️ using React, Express.js , MongoDB , Node.js and Microsoft Azure.

</div>
