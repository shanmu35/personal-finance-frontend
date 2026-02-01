// import Navbar from "../components/Navbar";
// import "../styles/dashboard.css";

// function Reports() {
//   return (
//     <>
//       <Navbar />
//       <div className="page">
//         <h2>Monthly Summary</h2>
//         <p>Income: ₹15,000</p>
//         <p>Expenses: ₹9,800</p>
//         <p>Savings: ₹5,200</p>
//       </div>
//     </>
//   );
// }

// export default Reports;


// import "../styles/reports.css";

// function Reports() {
//   return (
//     <div className="reports-page">
//       <h2 className="reports-title">Financial Reports</h2>
//       <p className="reports-subtitle">
//         Analyze your income and expenses clearly
//       </p>

//       {/* Summary Cards */}
//       <div className="report-cards">
//         <div className="report-card">
//           <h4>Total Income</h4>
//           <p>₹25,000</p>
//         </div>

//         <div className="report-card">
//           <h4>Total Expense</h4>
//           <p>₹12,300</p>
//         </div>

//         <div className="report-card">
//           <h4>Savings</h4>
//           <p>₹7,500</p>
//         </div>

//         <div className="report-card">
//           <h4>Balance</h4>
//           <p>₹5,200</p>
//         </div>
//       </div>

//       {/* Report Table */}
//       <div className="report-box">
//         <h3>Transaction Summary</h3>

//         <table>
//           <thead>
//             <tr>
//               <th>Date</th>
//               <th>Type</th>
//               <th>Category</th>
//               <th>Amount</th>
//             </tr>
//           </thead>

//           <tbody>
//             <tr>
//               <td>20-01-2026</td>
//               <td>Income</td>
//               <td>Salary</td>
//               <td>₹20,000</td>
//             </tr>

//             <tr>
//               <td>22-01-2026</td>
//               <td>Expense</td>
//               <td>Food</td>
//               <td>₹800</td>
//             </tr>

//             <tr>
//               <td>24-01-2026</td>
//               <td>Expense</td>
//               <td>Travel</td>
//               <td>₹1,500</td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default Reports;



import { useEffect, useState } from "react";
import api from "../api";
import "../styles/reports.css";   // ✅ reports CSS

function Reports() {

  const user = JSON.parse(localStorage.getItem("user"));
  const [data, setData] = useState({});

  useEffect(() => {
    api.get(`/reports/summary/${user.id}`)
      .then(res => setData(res.data))
      .catch(() => alert("Error loading report"));
  }, []);

  return (
    <div className="reports-wrapper">
      <h2 className="reports-title">Financial Reports</h2>

      <div className="reports-cards">
        <div className="report-card">
          <p>Total Income</p>
          <h3>₹{data.totalIncome}</h3>
        </div>

        <div className="report-card">
          <p>Total Expense</p>
          <h3>₹{data.totalExpense}</h3>
        </div>

        <div className="report-card">
          <p>Savings</p>
          <h3>₹{data.savings}</h3>
        </div>

        <div className="report-card">
          <p>Balance</p>
          <h3>₹{data.balance}</h3>
        </div>
      </div>
    </div>
  );
}

export default Reports;
