# 💰 Paisa Tracker — MERN Expense Tracker (INR)

A full-stack expense tracker built with **MongoDB, Express, React, Node.js** with amounts in **Indian Rupees (₹)**.

---

## 📁 Project Structure

```
expense-tracker-inr/
├── backend/
│   ├── controllers/
│   │   ├── income.js
│   │   └── expense.js
│   ├── db/
│   │   └── db.js
│   ├── models/
│   │   ├── IncomeModel.js
│   │   └── ExpenseModel.js
│   ├── routes/
│   │   └── transactions.js
│   ├── .env
│   ├── app.js
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Dashboard/Dashboard.js
    │   │   ├── Income/Income.js
    │   │   ├── Expense/Expense.js
    │   │   ├── History/History.js
    │   │   ├── Navbar/Navbar.js
    │   │   └── Form/
    │   │       ├── TransactionForm.js
    │   │       └── TransactionItem.js
    │   ├── context/
    │   │   └── globalContext.js
    │   ├── styles/
    │   │   └── GlobalStyle.js
    │   ├── App.js
    │   └── index.js
    └── package.json
```

---

## 🚀 Setup & Run

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)

---

### 1. Backend Setup

```bash
cd backend
npm install
```

Edit `.env` file:
```env
PORT=5001
MONGO_URL=mongodb://localhost:27017/expense-tracker-inr
```

> For MongoDB Atlas, replace MONGO_URL with your Atlas connection string.

Start the backend:
```bash
npm run dev      # with nodemon (auto-restart)
# or
npm start        # without nodemon
```

Backend runs at: **http://localhost:5001**

---

### 2. Frontend Setup

Open a new terminal:
```bash
cd frontend
npm install
npm start
```

Frontend runs at: **http://localhost:3000**

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/add-income` | Add income |
| GET | `/api/v1/get-incomes` | Get all incomes |
| DELETE | `/api/v1/delete-income/:id` | Delete income |
| GET | `/api/v1/income-stats` | Income statistics |
| POST | `/api/v1/add-expense` | Add expense |
| GET | `/api/v1/get-expenses` | Get all expenses |
| DELETE | `/api/v1/delete-expense/:id` | Delete expense |
| GET | `/api/v1/expense-stats` | Expense statistics |

---

## ✨ Features

- ₹ Indian Rupee formatting (e.g. ₹1,50,000)
- Dashboard with Doughnut + Bar charts
- Income & Expense management
- Indian-specific categories (Salary, Mutual Funds, EMI, etc.)
- Monthly grouped transaction history
- Filter & sort transactions
- Savings rate calculator
- Dark theme UI

---

## 🔧 Troubleshooting

| Error | Fix |
|-------|-----|
| `EADDRINUSE` on port 5001 | Change PORT in `.env` |
| MongoDB connection failed | Check MONGO_URL in `.env` |
| CORS error | Make sure backend is running before frontend |
| Data not showing | Verify backend port matches `BASE_URL` in `globalContext.js` |
