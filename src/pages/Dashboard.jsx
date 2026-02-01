// import Navbar from "../components/Navbar";
// import Card from "../components/Card";
// import "../styles/dashboard.css";

// function Dashboard() {
//   return (
//     <>
//       <Navbar />
//       <div className="dashboard">
//         <Card title="Total Income" value="12,500" />
//         <Card title="Expenses" value="7,300" />
//         <Card title="Savings" value="3,200" />
//         <Card title="Balance" value="5,200" />
//       </div>
//     </>
//   );
// }

// export default Dashboard;



import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="page-wrapper">
        <div className="dashboard-card">
          <div className="stat">
            <h4>Total Income</h4>
            <p>₹12,500</p>
          </div>

          <div className="stat">
            <h4>Expenses</h4>
            <p>₹7,300</p>
          </div>

          <div className="stat">
            <h4>Savings</h4>
            <p>₹3,200</p>
          </div>

          <div className="stat">
            <h4>Balance</h4>
            <p>₹5,200</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;

