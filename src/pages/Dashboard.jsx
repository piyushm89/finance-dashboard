import { useState, useEffect } from "react";
import SummaryCard from "../components/SummaryCard";
import TransactionList from "../components/TransactionList";
import Charts from "../components/Charts";
import Insights from "../components/Insights";
import { transactions as initialData } from "../data/mockData";

function Dashboard() {
  const [role, setRole] = useState("viewer");

  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : initialData;
  });

  const [showForm, setShowForm] = useState(false);
  const [newTransaction, setNewTransaction] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(data));
  }, [data]);

  const income = data
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = data
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  // Add Transaction Handler
  const handleAddTransaction = () => {
    const newEntry = {
      id: Date.now(),
      ...newTransaction,
      amount: Number(newTransaction.amount),
    };

    setData([newEntry, ...data]);
    setShowForm(false);
    setNewTransaction({
      date: "",
      amount: "",
      category: "",
      type: "expense",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Finance Dashboard
        </h1>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border px-3 py-2 rounded-lg"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* ADMIN ONLY */}
      {role === "admin" && (
        <>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg mb-4"
          >
            + Add Transaction
          </button>

          {showForm && (
            <div className="bg-white p-4 rounded-xl shadow mb-4">
              <div className="grid md:grid-cols-4 gap-3">
                <input
                  type="date"
                  className="border p-2 rounded"
                  value={newTransaction.date}
                  onChange={(e) =>
                    setNewTransaction({
                      ...newTransaction,
                      date: e.target.value,
                    })
                  }
                />
                <input
                  type="number"
                  placeholder="Amount"
                  className="border p-2 rounded"
                  value={newTransaction.amount}
                  onChange={(e) =>
                    setNewTransaction({
                      ...newTransaction,
                      amount: e.target.value,
                    })
                  }
                />
                <input
                  type="text"
                  placeholder="Category"
                  className="border p-2 rounded"
                  value={newTransaction.category}
                  onChange={(e) =>
                    setNewTransaction({
                      ...newTransaction,
                      category: e.target.value,
                    })
                  }
                />
                <select
                  className="border p-2 rounded"
                  value={newTransaction.type}
                  onChange={(e) =>
                    setNewTransaction({
                      ...newTransaction,
                      type: e.target.value,
                    })
                  }
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>

              <button
                onClick={handleAddTransaction}
                className="mt-3 bg-green-600 text-white px-4 py-2 rounded"
              >
                Add
              </button>
            </div>
          )}
        </>
      )}

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard title="Balance" amount={balance} />
        <SummaryCard title="Income" amount={income} />
        <SummaryCard title="Expense" amount={expense} />
      </div>

      {/* Charts */}
      <Charts transactions={data} />

      {/* Insights */}
      <Insights transactions={data} />

      {/* Transactions */}
      <TransactionList transactions={data} />
    </div>
  );
}

export default Dashboard;