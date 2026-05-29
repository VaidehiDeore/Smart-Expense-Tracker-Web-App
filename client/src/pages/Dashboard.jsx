import { useEffect, useState } from "react";
import API from "../services/api";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowDownCircle, ArrowUpCircle, PiggyBank, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    savingsRate: 0,
    categoryData: [],
    monthlyData: [],
    transactionCount: 0,
    budgetCount: 0,
  });

  const loadDashboard = async () => {
    const { data } = await API.get("/dashboard/summary");
    setSummary(data);
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const cards = [
    {
      title: "Total Income",
      value: `₹${summary.totalIncome}`,
      icon: ArrowUpCircle,
      className: "orange-card",
    },
    {
      title: "Total Expense",
      value: `₹${summary.totalExpense}`,
      icon: ArrowDownCircle,
    },
    {
      title: "Balance",
      value: `₹${summary.balance}`,
      icon: PiggyBank,
    },
    {
      title: "Savings Rate",
      value: `${summary.savingsRate}%`,
      icon: TrendingUp,
    },
  ];

  const colors = ["#ff5a1f", "#ff8a3d", "#f97316", "#fb923c", "#fed7aa"];

  return (
    <div className="page">
      <div className="page-title">
        <div>
          <h2>Overview</h2>
          <p>Here is your income, expense, budget, and cashflow summary.</p>
        </div>
      </div>

      <div className="kpi-grid">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className={`kpi-card ${card.className || ""}`}>
              <div className="kpi-top">
                <Icon size={22} />
                <span>{card.title}</span>
              </div>
              <h3>{card.value}</h3>
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <div className="chart-card">
          <h3>Category-wise Spending</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={summary.categoryData}
                dataKey="amount"
                nameKey="category"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={4}
              >
                {summary.categoryData.map((_, index) => (
                  <Cell key={index} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card wide">
          <h3>Monthly Income vs Expense</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={summary.monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2c2c2c" />
              <XAxis dataKey="month" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip />
              <Bar dataKey="income" fill="#ff5a1f" radius={[8, 8, 0, 0]} />
              <Bar dataKey="expense" fill="#555" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card wide">
          <h3>Cashflow Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={summary.monthlyData}>
              <defs>
                <linearGradient id="cashflow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff5a1f" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ff5a1f" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="income"
                stroke="#ff5a1f"
                fillOpacity={1}
                fill="url(#cashflow)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mini-card">
          <h3>Project Stats</h3>
          <p>Transactions: {summary.transactionCount}</p>
          <p>Budgets: {summary.budgetCount}</p>
        </div>
      </div>
    </div>
  );
}