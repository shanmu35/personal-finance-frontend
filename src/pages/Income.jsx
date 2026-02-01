// import Navbar from "../components/Navbar";

// function Income() {
//   return (
//     <div>
//       <Navbar />

//       <div className="page">
//         <h2>Add Income / Expense</h2>

//         <input type="text" placeholder="Source" />
//         <input type="number" placeholder="Amount" />
//         <button>Add</button>
//       </div>
//     </div>
//   );
// }

// export default Income;


// import Navbar from "../components/Navbar";
// import "../styles/auth.css";
// import "../styles/income.css";

// function Income() {
//   return (
//     <>
//       <Navbar />

//       {/* Income page only */}
//       <div className="income-wrapper">
//         <div className="auth-card income-card">
//           <h2>Add Income</h2>

//           <input type="text" placeholder="Source" />
//           <input type="number" placeholder="Amount" />

//           <button>Add</button>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Income;




import { useState } from "react";
import api from "../api";
import "../styles/income.css";

function Income() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [amount, setAmount] = useState("");
  const [source, setSource] = useState("");
  const [date, setDate] = useState("");

  const handleAddIncome = async () => {
    try {
      const res = await api.post("/income/add", {
        amount,
        source,
        date,
        userId: user.id
      });

      alert(res.data.message);

      setAmount("");
      setSource("");
      setDate("");

    } catch (err) {
      alert("Error adding income");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Add Income</h2>

        <input
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />

        <input
          placeholder="Source"
          value={source}
          onChange={e => setSource(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
        />

        <button onClick={handleAddIncome}>Add Income</button>
      </div>
    </div>
  );
}

export default Income;
