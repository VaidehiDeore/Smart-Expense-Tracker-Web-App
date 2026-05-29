import { useEffect, useState } from "react";
import API from "../services/api";
import { Plus, Trash2 } from "lucide-react";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("");
  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "",
    paymentMethod: "UPI",
    currency: "INR",
    note: "",
    date: new Date().toISOString().slice(0, 10),
    isRecurring: false,
    recurringFrequency: "none",
  });

  const loadTransactions = async () => {
    const url = filter ? `/transactions?category=${filter}` : "/transactions";
    const { data } = await API.get(url);
    setTransactions(data);
  };

  useEffect(() => {
    loadTransactions();
  }, [filter]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/transactions", {
      ...form,
      amount: Number(form.amount),
    });

    setForm({
      title: "",
      amount: "",
      type: "expense",
      category: "",
      paymentMethod: "UPI",
      currency: "INR",
      note: "",
      date: new Date().toISOString().slice(0, 10),
      isRecurring: false,
      recurringFrequency: "none",
    });

    loadTransactions();
  };

  const deleteTransaction = async (id) => {
    await API.delete(`/transactions/${id}`);
    loadTransactions();
  };

  return (
    <div className="page">
      <div className="page-title">
        <div>
          <h2>Transactions</h2>
          <p>Add income, expenses, recurring entries, and filter by category.</p>
        </div>
      </div>

      <div className="form-table-grid">
        <div className="form-card">
          <h3>
            <Plus size={18} /> Add Transaction
          </h3>

          <form onSubmit={handleSubmit}>
            <input
              placeholder="Title e.g. Zomato order"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />

            <input
              type="number"
              placeholder="Amount"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />

            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <input
              placeholder="Category or leave blank for auto-category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />

            <select
              value={form.paymentMethod}
              onChange={(e) =>
                setForm({ ...form, paymentMethod: e.target.value })
              }
            >
              <option>UPI</option>
              <option>Cash</option>
              <option>Card</option>
              <option>Bank Transfer</option>
            </select>

            <select
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value })}
            >
              <option>INR</option>
              <option>USD</option>
              <option>EUR</option>
            </select>

            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />

            <textarea
              placeholder="Note"
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
            />

            <label className="check-row">
              <input
                type="checkbox"
                checked={form.isRecurring}
                onChange={(e) =>
                  setForm({ ...form, isRecurring: e.target.checked })
                }
              />
              Recurring Transaction
            </label>

            {form.isRecurring && (
              <select
                value={form.recurringFrequency}
                onChange={(e) =>
                  setForm({ ...form, recurringFrequency: e.target.value })
                }
              >
                <option value="monthly">Monthly</option>
                <option value="weekly">Weekly</option>
                <option value="daily">Daily</option>
              </select>
            )}

            <button type="submit">Save Transaction</button>
          </form>
        </div>

        <div className="table-card">
          <div className="table-header">
            <h3>Transaction List</h3>
            <input
              placeholder="Filter category"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {transactions.map((t) => (
                  <tr key={t._id}>
                    <td>{t.title}</td>
                    <td>
                      <span className={`badge ${t.type}`}>{t.type}</span>
                    </td>
                    <td>{t.category}</td>
                    <td>₹{t.amount}</td>
                    <td>{new Date(t.date).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="icon-btn"
                        onClick={() => deleteTransaction(t._id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}

                {transactions.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty">
                      No transactions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}