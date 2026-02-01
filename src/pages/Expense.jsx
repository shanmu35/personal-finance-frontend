import { useState } from "react";
import api from "../api";
import "../styles/auth.css";   // ✅ CSS import added

function Expense() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const handleAddExpense = async () => {
    try {
      const res = await api.post("/expense/add", {
        amount,
        category,
        date,
        userId: user.id
      });

      alert(res.data.message);
    } catch {
      alert("Error adding expense");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Add Expense</h2>

        <input
          placeholder="Amount"
          onChange={e => setAmount(e.target.value)}
        />

        <input
          placeholder="Category"
          onChange={e => setCategory(e.target.value)}
        />

        <input
          type="date"
          onChange={e => setDate(e.target.value)}
        />

        <button onClick={handleAddExpense}>
          Add Expense
        </button>
      </div>
    </div>
  );
}

export default Expense;
