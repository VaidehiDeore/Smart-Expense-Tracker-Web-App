import { useEffect, useState } from "react";
import API from "../services/api";
import { Trash2 } from "lucide-react";

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [form, setForm] = useState({
    category: "Food",
    limit: "",
    month: new Date().toISOString().slice(0, 7),
    currency: "INR",
  });

  const loadBudgets = async () => {
    const { data } = await API.get("/budgets");
    setBudgets(data);
  };

  useEffect(() => {
    loadBudgets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/budgets", {
      ...form,
      limit: Number(form.limit),
    });

    setForm({
      category: "Food",
      limit: "",
      month: new Date().toISOString().slice(0, 7),
      currency: "INR",
    });

    loadBudgets();
  };

  const deleteBudget = async (id) => {
    await API.delete(`/budgets/${id}`);
    loadBudgets();
  };

  return (
    <div className="page">
      <div className="page-title">
        <div>
          <h2>Budgets</h2>
          <p>Create monthly category budgets and track usage.</p>
        </div>
      </div>

      <div className="form-table-grid">
        <div className="form-card">
          <h3>Create Budget</h3>

          <form onSubmit={handleSubmit}>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option>Food</option>
              <option>Rent</option>
              <option>Travel</option>
              <option>Shopping</option>
              <option>Bills</option>
              <option>Education</option>
              <option>Other</option>
            </select>

            <input
              type="number"
              placeholder="Budget limit"
              value={form.limit}
              onChange={(e) => setForm({ ...form, limit: e.target.value })}
            />

            <input
              type="month"
              value={form.month}
              onChange={(e) => setForm({ ...form, month: e.target.value })}
            />

            <select
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value })}
            >
              <option>INR</option>
              <option>USD</option>
              <option>EUR</option>
            </select>

            <button type="submit">Save Budget</button>
          </form>
        </div>

        <div className="budget-list">
          {budgets.map((b) => (
            <div key={b._id} className="budget-card">
              <div className="budget-head">
                <div>
                  <h3>{b.category}</h3>
                  <p>{b.month}</p>
                </div>

                <button className="icon-btn" onClick={() => deleteBudget(b._id)}>
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="budget-values">
                <span>Spent: ₹{b.spent}</span>
                <span>Limit: ₹{b.limit}</span>
              </div>

              <div className="progress">
                <div
                  style={{ width: `${Math.min(b.percentage, 100)}%` }}
                  className={
                    b.alert === "Exceeded"
                      ? "progress-fill danger"
                      : b.alert === "Warning"
                      ? "progress-fill warning"
                      : "progress-fill"
                  }
                ></div>
              </div>

              <p className={`budget-alert ${b.alert.toLowerCase()}`}>
                {b.alert} - {b.percentage}%
              </p>
            </div>
          ))}

          {budgets.length === 0 && (
            <div className="empty-card">No budgets created yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}