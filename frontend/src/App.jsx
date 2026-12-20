import { useState } from "react";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  ChartNoAxesCombined,
  Settings,
  Plus,
  TrendingUp,
  TrendingDown,
  Utensils,
  Bus,
  ShoppingBag,
  BookOpen,
  X,
  CircleDollarSign
} from "lucide-react";

const initialTransactions = [
  {
    id: 1,
    title: "Lunch",
    category: "Food",
    date: "2026-12-20",
    amount: 120,
    type: "expense"
  },
  {
    id: 2,
    title: "Bus fare",
    category: "Transport",
    date: "2026-12-20",
    amount: 40,
    type: "expense"
  },
  {
    id: 3,
    title: "Stationery",
    category: "Education",
    date: "2026-12-19",
    amount: 250,
    type: "expense"
  },
  {
    id: 4,
    title: "Pocket money",
    category: "Other",
    date: "2026-12-18",
    amount: 3000,
    type: "income"
  }
];

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Transactions", icon: ArrowLeftRight },
  { name: "Budgets", icon: Wallet },
  { name: "Analytics", icon: ChartNoAxesCombined }
];

const categories = {
  expense: ["Food", "Transport", "Shopping", "Education", "Personal Care", "Entertainment", "Other"],
  income: ["Pocket Money", "Scholarship", "Part-time Job", "Other"]
};

const categoryIcons = {
  Food: Utensils,
  Transport: Bus,
  Shopping: ShoppingBag,
  Education: BookOpen,
  "Personal Care": CircleDollarSign,
  Entertainment: CircleDollarSign,
  Other: CircleDollarSign,
  "Pocket Money": Wallet,
  Scholarship: BookOpen,
  "Part-time Job": Wallet
};

function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().split("T")[0],
    type: "expense"
  });

  const monthlyBudget = 5000;

  const totalSpent = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const remaining = monthlyBudget - totalSpent;

  const handleTypeChange = (type) => {
    setForm({
      ...form,
      type,
      category: categories[type][0]
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || Number(form.amount) <= 0) {
      alert("Please enter a valid description and amount.");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount)
    };

    setTransactions([newTransaction, ...transactions]);
    setShowModal(false);

    setForm({
      title: "",
      amount: "",
      category: "Food",
      date: new Date().toISOString().split("T")[0],
      type: "expense"
    });
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <h2>StudentSpend</h2>
        </div>

        <p className="nav-label">MENU</p>

        <nav>
          {navigation.map((item, index) => {
            const Icon = item.icon;

            return (
              <a
                href="#"
                key={item.name}
                className={index === 0 ? "nav-item active" : "nav-item"}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </a>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <a href="#" className="nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </a>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <p className="breadcrumb">Overview / Dashboard</p>

          <div className="profile">
            <div className="avatar">S</div>
            <span>Student</span>
          </div>
        </header>

        <section className="dashboard-content">
          <div className="welcome-section">
            <div>
              <h1>Good afternoon!</h1>
              <p>Here's what's happening with your money.</p>
            </div>

            <button
              className="add-button"
              onClick={() => setShowModal(true)}
            >
              <Plus size={18} />
              Add transaction
            </button>
          </div>

          <div className="summary-grid">
            <div className="summary-card">
              <p>Monthly Budget</p>
              <h2>₹{monthlyBudget.toLocaleString("en-IN")}</h2>
              <span className="card-note">Your spending limit</span>
            </div>

            <div className="summary-card">
              <p>Total Spent</p>
              <h2>₹{totalSpent.toLocaleString("en-IN")}</h2>
              <span className="card-note negative">
                <TrendingDown size={15} />
                {((totalSpent / monthlyBudget) * 100).toFixed(1)}% of budget used
              </span>
            </div>

            <div className="summary-card">
              <p>Remaining Budget</p>
              <h2>₹{remaining.toLocaleString("en-IN")}</h2>
              <span className="card-note positive">
                <TrendingUp size={15} />
                {((remaining / monthlyBudget) * 100).toFixed(1)}% remaining
              </span>
            </div>
          </div>

          <div className="summary-card" style={{ marginBottom: 35 }}>
            <p>Total Income</p>
            <h2>₹{totalIncome.toLocaleString("en-IN")}</h2>
            <span className="card-note positive">
              Money received
            </span>
          </div>

          <div className="section-heading">
            <h2>Recent Transactions</h2>
            <span>{transactions.length} transactions</span>
          </div>

          <div className="transactions-card">
            {transactions.map((transaction) => {
              const Icon = categoryIcons[transaction.category] || CircleDollarSign;

              return (
                <div className="transaction-row" key={transaction.id}>
                  <div className="transaction-icon">
                    <Icon size={20} />
                  </div>

                  <div className="transaction-info">
                    <h4>{transaction.title}</h4>
                    <p>{transaction.category} · {transaction.date}</p>
                  </div>

                  <div
                    className="transaction-amount"
                    style={{
                      color: transaction.type === "income" ? "#059669" : "#172554"
                    }}
                  >
                    {transaction.type === "income" ? "+" : "-"} ₹
                    {transaction.amount.toLocaleString("en-IN")}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {showModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Add Transaction</h2>

              <button
                className="close-button"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="type-selector">
              <button
                className={form.type === "expense" ? "type-button selected" : "type-button"}
                onClick={() => handleTypeChange("expense")}
                type="button"
              >
                Expense
              </button>

              <button
                className={form.type === "income" ? "type-button selected" : "type-button"}
                onClick={() => handleTypeChange("income")}
                type="button"
              >
                Income
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Description</label>
              <input
                type="text"
                placeholder="e.g. Lunch, Bus fare..."
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />

              <label>Amount (₹)</label>
              <input
                type="number"
                placeholder="Enter amount"
                min="0.01"
                step="0.01"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                required
              />

              <label>Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {categories[form.type].map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <label>Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />

              <button type="submit" className="save-button">
                Save Transaction
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
