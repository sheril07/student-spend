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
  BookOpen
} from "lucide-react";

const transactions = [
  {
    title: "Lunch",
    category: "Food",
    date: "Today, 1:30 PM",
    amount: 120,
    icon: Utensils
  },
  {
    title: "Bus fare",
    category: "Transport",
    date: "Today, 9:00 AM",
    amount: 40,
    icon: Bus
  },
  {
    title: "Stationery",
    category: "Education",
    date: "Yesterday",
    amount: 250,
    icon: BookOpen
  },
  {
    title: "Shopping",
    category: "Personal",
    date: "Yesterday",
    amount: 450,
    icon: ShoppingBag
  }
];

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Transactions", icon: ArrowLeftRight },
  { name: "Budgets", icon: Wallet },
  { name: "Analytics", icon: ChartNoAxesCombined }
];

function App() {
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
          <div>
            <p className="breadcrumb">Overview / Dashboard</p>
          </div>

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

            <button className="add-button">
              <Plus size={18} />
              Add transaction
            </button>
          </div>

          <div className="summary-grid">

            <div className="summary-card">
              <p>Monthly Budget</p>
              <h2>₹5,000</h2>
              <span className="card-note">Your spending limit</span>
            </div>

            <div className="summary-card">
              <p>Total Spent</p>
              <h2>₹2,850</h2>
              <span className="card-note negative">
                <TrendingDown size={15} /> 57% of budget used
              </span>
            </div>

            <div className="summary-card">
              <p>Remaining Balance</p>
              <h2>₹2,150</h2>
              <span className="card-note positive">
                <TrendingUp size={15} /> 43% remaining
              </span>
            </div>

          </div>

          <div className="section-heading">
            <h2>Recent Transactions</h2>
            <a href="#">View all</a>
          </div>

          <div className="transactions-card">

            {transactions.map((transaction, index) => {
              const Icon = transaction.icon;

              return (
                <div className="transaction-row" key={index}>

                  <div className="transaction-icon">
                    <Icon size={20} />
                  </div>

                  <div className="transaction-info">
                    <h4>{transaction.title}</h4>
                    <p>{transaction.category} · {transaction.date}</p>
                  </div>

                  <div className="transaction-amount">
                    - ₹{transaction.amount}
                  </div>

                </div>
              );
            })}

          </div>

        </section>
      </main>

    </div>
  );
}

export default App;
