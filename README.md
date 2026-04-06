# Finance Dashboard UI

This project is a simple finance dashboard built using React. The idea was to create a clean and interactive interface where a user can track income, expenses, and overall balance.

The focus of this project is completely on frontend development — how the UI is designed, how components are structured, and how data is handled without any backend.

---

## Features

- Summary cards showing Balance, Income, and Expenses
- Line chart to visualize financial trends over time
- Pie chart for category-wise expense distribution
- Transactions table with:
  - Search functionality
  - Filter by income or expense
- Basic role-based UI:
  - Viewer → can only view data
  - Admin → can add new transactions
- Insights section showing:
  - Highest spending category
  - Total expense
  - Saving or overspending status
- Data persistence using browser localStorage

---

## Tech Stack

- React (with Vite)
- Tailwind CSS
- Recharts

---

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Piyushm89/finance-dashboard.git
cd finance-dashboard




How It Works

All the data is handled on the frontend using React state.

To keep things simple, transactions are stored in the browser’s localStorage. This means the data will remain even after refreshing the page.

There is no backend or database used in this project.

Role-Based UI

This project includes a simple role switch to simulate different user behavior:

Viewer → can only view dashboard and transactions
Admin → can add new transactions using a basic form

This is implemented only on the frontend for demonstration purposes.

Notes
Uses mock data initially
Not meant for production use
Built mainly to demonstrate frontend skills and UI thinking
Deployment

The project is deployed and can be accessed here:

👉 https://finance-dashboard-omega-gules.vercel.app/

Final Thoughts

This project was a good exercise in building a structured and interactive dashboard using only frontend tools. The goal was to keep things simple, readable, and user-friendly.
