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
  CircleDollarSign,
  Pencil,
  Trash2,
  Search,
} from "lucide-react";

// Initial transaction data
const initialTransactions = [
  {
    id: 1,
    title: "Lunch",
    amount: 120,
    type: "expense",
    category: "Food",
    date: "2026-12-20",
  },
  {
    id: 2,
    title: "Bus fare",
    amount: 40,
    type: "expense",
    category: "Transport",
    date: "2026-12-20",
  },
  {
    id: 3,
    title: "Stationery",
    amount: 250,
    type: "expense",
    category: "Education",
    date: "2026-12-19",
  },
  {
    id: 4,
    title: "Pocket money",
    amount: 3000,
    type: "income",
    category: "Other",
    date: "2026-12-18",
  },
];

// Sidebar navigation
const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Transactions", icon: ArrowLeftRight },
  { name: "Budgets", icon: Wallet },
  { name: "Analytics", icon: ChartNoAxesCombined },
];

// Transaction categories
const categories = {
  expense: ["Food", "Transport", "Shopping", "Education", "Other"],
  income: ["Pocket Money", "Salary", "Other"],
};

// Icons for transaction categories
const categoryIcons = {
  Food: Utensils,
  Transport: Bus,
  Shopping: ShoppingBag,
  Education: BookOpen,
  Other: CircleDollarSign,
  "Pocket Money": CircleDollarSign,
  Salary: CircleDollarSign,
};

function App() {
  // State variables
  const [transactions, setTransactions] = useState(initialTransactions);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "Food",
    date: new Date().toISOString().split("T")[0],
  });

  // Monthly budget
  const monthlyBudget = 5000;

  // Calculate total expenses
  const totalSpent = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Calculate total income
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Calculate remaining budget
  const remaining = monthlyBudget - totalSpent;

  // Open modal for adding a transaction
  const openAddModal = () => {
    setEditingId(null);

    setForm({
      title: "",
      amount: "",
      type: "expense",
      category: "Food",
      date: new Date().toISOString().split("T")[0],
    });

    setShowModal(true);
  };

  // Open modal for editing a transaction
  const handleEdit = (transaction) => {
    setEditingId(transaction.id);

    setForm({
      title: transaction.title,
      amount: transaction.amount,
      type: transaction.type,
      category: transaction.category,
      date: transaction.date,
    });

    setShowModal(true);
  };

  // Close modal and reset form
  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);

    setForm({
      title: "",
      amount: "",
      type: "expense",
      category: "Food",
      date: new Date().toISOString().split("T")[0],
    });
  };

  // Delete transaction
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (confirmed) {
      setTransactions((previousTransactions) =>
        previousTransactions.filter((transaction) => transaction.id !== id)
      );
    }
  };

  // Handle changes in form fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  // Change transaction type and reset category
  const handleTypeChange = (type) => {
    setForm((previousForm) => ({
      ...previousForm,
      type,
      category: categories[type][0],
    }));
  };

  // Add or update transaction
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.amount || Number(form.amount) <= 0) {
      alert("Please enter a valid title and amount.");
      return;
    }

    const transactionData = {
      ...form,
      amount: Number(form.amount),
    };

    if (editingId !== null) {
      // Update existing transaction
      setTransactions((previousTransactions) =>
        previousTransactions.map((transaction) =>
          transaction.id === editingId
            ? { ...transaction, ...transactionData }
            : transaction
        )
      );
    } else {
      // Add new transaction
      const newTransaction = {
        ...transactionData,
        id: Date.now(),
      };

      setTransactions((previousTransactions) => [
        newTransaction,
        ...previousTransactions,
      ]);
    }

    closeModal();
  };

  // Filter transactions
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType =
      filterType === "all" || transaction.type === filterType;

    const matchesCategory =
      filterCategory === "all" ||
      transaction.category === filterCategory;

    return matchesSearch && matchesType && matchesCategory;
  });

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">
            <Wallet size={24} />
          </div>

          <h2>StudentSpend</h2>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-heading">MENU</p>

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                className={`nav-item ${
                  item.name === "Dashboard" ? "active" : ""
                }`}
                key={item.name}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item">
            <Settings size={20} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="profile-avatar">S</div>

            <div>
              <h4>Student</h4>
              <p>Personal Account</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Bar */}
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Here's what's happening with your money.</p>
          </div>

          <button className="add-button" onClick={openAddModal}>
            <Plus size={18} />
            Add Transaction
          </button>
        </header>

        {/* Welcome Section */}
        <section className="welcome-section">
          <div>
            <h2>Welcome back! 👋</h2>
            <p>Keep track of your spending and stay on budget.</p>
          </div>
        </section>

        {/* Summary Cards */}
        <section className="summary-cards">
          <div className="summary-card">
            <div className="card-top">
              <p>Monthly Budget</p>
              <div className="card-icon blue">
                <Wallet size={20} />
              </div>
            </div>

            <h2>₹{monthlyBudget.toLocaleString("en-IN")}</h2>
            <p className="card-description">Your monthly spending limit</p>
          </div>

          <div className="summary-card">
            <div className="card-top">
              <p>Total Spent</p>
              <div className="card-icon red">
                <TrendingDown size={20} />
              </div>
            </div>

            <h2>₹{totalSpent.toLocaleString("en-IN")}</h2>
            <p className="card-description">Your total expenses</p>
          </div>

          <div className="summary-card">
            <div className="card-top">
              <p>Remaining Budget</p>
              <div className="card-icon green">
                <TrendingUp size={20} />
              </div>
            </div>

            <h2
              style={{
                color: remaining < 0 ? "#dc2626" : "#059669",
              }}
            >
              ₹{remaining.toLocaleString("en-IN")}
            </h2>

            <p className="card-description">Budget left to spend</p>
          </div>

          <div className="summary-card">
            <div className="card-top">
              <p>Total Income</p>
              <div className="card-icon purple">
                <CircleDollarSign size={20} />
              </div>
            </div>

            <h2>₹{totalIncome.toLocaleString("en-IN")}</h2>
            <p className="card-description">Your total income</p>
          </div>
        </section>

        {/* Transactions Section */}
        <section className="transactions-section">
          <div className="section-header">
            <div>
              <h2>Recent Transactions</h2>
              <p>Manage and track your transactions.</p>
            </div>

            <button className="add-button" onClick={openAddModal}>
              <Plus size={18} />
              Add New
            </button>
          </div>

          {/* Search and Filters */}
          <div className="filter-bar">
            <div className="search-box">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            <select
              value={filterType}
              onChange={(event) => setFilterType(event.target.value)}
            >
              <option value="all">All Types</option>
              <option value="expense">Expenses</option>
              <option value="income">Income</option>
            </select>

            <select
              value={filterCategory}
              onChange={(event) => setFilterCategory(event.target.value)}
            >
              <option value="all">All Categories</option>

              {[...new Set(transactions.map((t) => t.category))].map(
                (category) => (
                  <option value={category} key={category}>
                    {category}
                  </option>
                )
              )}
            </select>
          </div>

          {/* Transaction List */}
          <div className="transactions-list">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => {
                const Icon =
                  categoryIcons[transaction.category] || CircleDollarSign;

                return (
                  <div className="transaction-row" key={transaction.id}>
                    <div className="transaction-icon">
                      <Icon size={20} />
                    </div>

                    <div className="transaction-info">
                      <h4>{transaction.title}</h4>

                      <p>
                        {transaction.category} · {transaction.date}
                      </p>
                    </div>

                    <div className="transaction-amount">
                      <span
                        style={{
                          color:
                            transaction.type === "income"
                              ? "#059669"
                              : "#172554",
                        }}
                      >
                        {transaction.type === "income" ? "+" : "-"} ₹
                        {transaction.amount.toLocaleString("en-IN")}
                      </span>

                      <div className="transaction-actions">
                        <button
                          onClick={() => handleEdit(transaction)}
                          title="Edit transaction"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => handleDelete(transaction.id)}
                          title="Delete transaction"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="empty-state">
                <p>No transactions found.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Add / Edit Transaction Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h2>
                {editingId !== null ? "Edit Transaction" : "Add Transaction"}
              </h2>

              <button className="close-button" onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Transaction Type */}
              <div className="type-selector">
                <button
                  type="button"
                  className={form.type === "expense" ? "selected" : ""}
                  onClick={() => handleTypeChange("expense")}
                >
                  Expense
                </button>

                <button
                  type="button"
                  className={form.type === "income" ? "selected" : ""}
                  onClick={() => handleTypeChange("income")}
                >
                  Income
                </button>
              </div>

              {/* Title */}
              <label>
                Transaction Name
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Lunch"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </label>

              {/* Amount */}
              <label>
                Amount (₹)
                <input
                  type="number"
                  name="amount"
                  placeholder="Enter amount"
                  min="1"
                  value={form.amount}
                  onChange={handleChange}
                  required
                />
              </label>

              {/* Category */}
              <label>
                Category
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  {categories[form.type].map((category) => (
                    <option value={category} key={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              {/* Date */}
              <label>
                Date
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </label>

              {/* Submit */}
              <button type="submit" className="save-button">
                {editingId !== null
                  ? "Update Transaction"
                  : "Save Transaction"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
