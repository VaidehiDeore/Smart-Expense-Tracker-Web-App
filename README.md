# 💰 Smart Expense Tracker Web App

A full-stack MERN Smart Expense Tracker Web App that helps users manage income, expenses, budgets, and spending analytics through a modern FinTech-style dashboard.

![Dashboard Overview](images/dashboard-overview.png)

---

# 📌 Project Overview

Smart Expense Tracker Web App is a complete full-stack personal finance management application developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

The application allows users to:

* Register and Login securely
* Add income and expense transactions
* Categorize spending
* Track monthly budgets
* Visualize financial data through charts
* Analyze cash flow trends
* Monitor savings
* Import transaction data using CSV
* Simulate receipt OCR functionality

The project is designed as an industry-oriented portfolio project demonstrating frontend development, backend development, database design, authentication, REST APIs, and data visualization.

---

# ❓ Problem Statement

Many students, employees, freelancers, families, and small businesses struggle to monitor their expenses effectively.

Traditional methods such as notebooks and spreadsheets become difficult to maintain as transaction volume increases.

Without proper tracking:

* Overspending goes unnoticed
* Budget planning becomes difficult
* Savings goals are not achieved
* Financial decisions become less informed

This project solves these problems by providing a centralized platform to track income, expenses, budgets, and financial analytics.

---

# 🎯 Objectives

* Track personal finances efficiently
* Categorize expenses automatically
* Monitor monthly budgets
* Visualize spending patterns
* Improve savings awareness
* Demonstrate full-stack development skills

---

# ✨ Features

## 🔐 Authentication Module

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Secure Session Management

---

## 💸 Transaction Management

* Add Income
* Add Expense
* Delete Transaction
* Category Filtering
* Payment Method Support
* Notes Support
* Recurring Transaction Support

Categories Include:

* Food
* Rent
* Travel
* Shopping
* Bills
* Education
* Salary
* Freelance
* Other

---

## 🎯 Budget Tracking

Users can:

* Create Monthly Budgets
* Track Spending by Category
* View Budget Utilization
* Monitor Remaining Budget

Budget Status:

* 🟢 Safe
* 🟡 Warning
* 🔴 Exceeded

---

## 📊 Dashboard Analytics

Dashboard includes:

### KPI Cards

* Total Income
* Total Expenses
* Current Balance
* Savings Rate

### Charts

* Category Wise Spending Pie Chart
* Monthly Income vs Expense Bar Chart
* Cashflow Trend Area Chart

### Statistics

* Transaction Count
* Budget Count

---

## 📂 Import Features

### CSV Import

Supports importing transaction data from CSV files.

### Receipt OCR Stub

Allows users to upload receipt images and simulate extraction of:

* Merchant Name
* Amount
* Category
* Suggested Expense Entry

---

## 🎨 User Interface

* Modern FinTech Dashboard
* Dark Theme
* Orange Accent Design
* Responsive Layout
* Sidebar Navigation
* Mobile Friendly Design
* Professional Card Components
* Interactive Charts

---

# 🛠 Tech Stack

## Frontend

* React.js
* Vite
* React Router DOM
* Axios
* Recharts
* Lucide React
* Tailwind CSS

---

## Backend

* Node.js
* Express.js
* JWT Authentication
* bcryptjs
* Multer
* CSV Parser

---

## Database

* MongoDB Atlas
* Mongoose ODM

---

## Development Tools

* Visual Studio Code
* Git
* GitHub
* PowerShell

---

# 🏗 System Architecture

```text
User
  │
  ▼
React Frontend
  │
  ├── Login/Register
  ├── Dashboard
  ├── Transactions
  ├── Budgets
  ├── CSV Import
  └── OCR Import
  │
  ▼
Axios API Calls
  │
  ▼
Express Backend
  │
  ├── Authentication APIs
  ├── Transaction APIs
  ├── Budget APIs
  ├── Dashboard APIs
  ├── Import APIs
  └── JWT Middleware
  │
  ▼
MongoDB Atlas
  │
  ├── Users Collection
  ├── Transactions Collection
  └── Budgets Collection
```

---

# 📁 Folder Structure

```text
Smart-Expense-Tracker-Web-App/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── images/
│   ├── login-page.png
│   ├── dashboard-overview.png
│   ├── transaction-management.png
│   └── budget-tracking.png
│
├── README.md
├── .gitignore
└── .env.example
```

---

# 🔗 API Endpoints

## Authentication APIs

```http
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
```

---

## Transaction APIs

```http
POST   /api/transactions
GET    /api/transactions
PUT    /api/transactions/:id
DELETE /api/transactions/:id
```

---

## Budget APIs

```http
POST   /api/budgets
GET    /api/budgets
DELETE /api/budgets/:id
```

---

## Dashboard APIs

```http
GET /api/dashboard/summary
```

---

## Import APIs

```http
POST /api/import/csv
POST /api/import/ocr
```

---

# 🖼 Project Screenshots

## Login Page

![Login Page](images/login-page.png)

---

## Dashboard Overview

![Dashboard Overview](images/dashboard-overview.png)

---

## Transaction Management

![Transaction Management](images/transaction-management.png)

---

## Budget Tracking

![Budget Tracking](images/budget-tracking.png)

---

# 🧪 Virtual Simulation

## Sample Income Transactions

```text
Internship Stipend        ₹20,000
Freelance Website Project ₹5,000
Scholarship              ₹10,000
Hackathon Prize          ₹3,000
```

---

## Sample Expense Transactions

```text
Zomato Dinner            ₹450
Bus Pass                 ₹1,200
Course Books             ₹1,500
Amazon Shopping          ₹2,500
Electricity Bill         ₹1,200
Netflix Subscription     ₹649
Train Ticket             ₹1,800
Restaurant Dinner        ₹950
```

---

## Sample Budgets

```text
Food Budget      ₹3,000
Travel Budget    ₹2,000
Shopping Budget  ₹2,500
Bills Budget     ₹2,000
```

---

## Dashboard Output

The dashboard automatically calculates:

```text
Total Income
Total Expense
Available Balance
Savings Percentage
Category Spending
Monthly Trends
Budget Utilization
```

---

# ⚙️ Installation Guide

## Clone Repository

```bash
git clone https://github.com/VaidehiDeore/Smart-Expense-Tracker-Web-App.git
cd Smart-Expense-Tracker-Web-App
```

---

# Backend Setup

```bash
cd server
npm install
```

Create .env file:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

Run Backend:

```bash
npm run dev
```

Expected Output:

```text
Server running on port 5000
MongoDB Connected Successfully
```

Backend URL:

```text
http://localhost:5000
```

---

# Frontend Setup

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

# 💡 Learning Outcomes

Through this project I learned:

* MERN Stack Development
* React Component Architecture
* REST API Development
* JWT Authentication
* MongoDB Atlas Integration
* Mongoose Schema Design
* CRUD Operations
* Frontend Backend Integration
* Axios API Communication
* Data Visualization Using Recharts
* Budget Tracking Logic
* Financial Analytics Development
* Responsive UI Design
* Git and GitHub Workflow
* Professional Documentation

---

# 🚀 Future Enhancements

Future improvements include:

* Real OCR Integration using Tesseract.js
* AI-Based Expense Categorization
* Email Budget Alerts
* PDF Report Generation
* Export Transactions to Excel
* Advanced Date Filters
* Edit Transaction Feature
* Family Expense Sharing
* Multi User Collaboration
* PWA Offline Support
* Cloud Deployment

---

# 👩‍💻 Author

**Vaidehi Deore**

