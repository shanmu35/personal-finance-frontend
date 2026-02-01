// import { useNavigate } from "react-router-dom";
// import "./../styles/dashboard.css";
// import "../styles/dashboard.css";


// function Navbar() {
//   const navigate = useNavigate();

//   return (
//     <div className="navbar">
//       <h3>Finance Manager</h3>
//       <div className="nav-links">
//         <span onClick={() => navigate("/dashboard")}>Home</span>
//         <span onClick={() => navigate("/income")}>Income</span>
//         <span onClick={() => navigate("/reports")}>Reports</span>
//         <span onClick={() => navigate("/")}>Logout</span>
//       </div>
//     </div>
//   );
// }

// export default Navbar;



import { useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="nav-left">Finance Manager</div>

      <div className="nav-center">
        <span onClick={() => navigate("/dashboard")}>Home</span>
        <span onClick={() => navigate("/income")}>Income</span>
        <span onClick={() => navigate("/reports")}>Reports</span>
        <span onClick={() => navigate("/")}>Logout</span>
      </div>
    </nav>
  );
}

export default Navbar;




