// import { useNavigate } from "react-router-dom";
// import "../styles/auth.css";
// import { Link } from "react-router-dom";


// function Register() {
//   const navigate = useNavigate();

//   return (
//     <div className="auth-wrapper">
//       <div className="auth-card">
//         <h2>Create Account</h2>

//         <input placeholder="Full Name" />
//         <input placeholder="Email" />
//         <input type="password" placeholder="Password" />

//         <button onClick={() => navigate("/")}>
//           Register
//         </button>

//         <p className="link">
//           Already user?
//           <span onClick={() => navigate("/")}> Login</span>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Register;






// import { useNavigate } from "react-router-dom";
// import { useState } from "react";
// import "../styles/auth.css";

// function Register() {
//   const navigate = useNavigate();

//   // ✅ NEW: state
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   // ✅ NEW: backend connect
//   const handleRegister = async () => {
//     try {
//       await fetch("http://localhost:8081/api/auth/login"
// , {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password })
//       });

//       alert("Registered successfully");
//       navigate("/");
//     } catch (err) {
//       alert("Server error");
//     }
//   };

//   return (
//     <div className="auth-wrapper">
//       <div className="auth-card">
//         <h2>Create Account</h2>

//         {/* UI SAME */}
//         <input
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         {/* UI SAME */}
//         <button onClick={handleRegister}>Register</button>

//         <p className="link">
//           Already user?
//           <span onClick={() => navigate("/")}> Login</span>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Register;






// import { useNavigate } from "react-router-dom";
// import "../styles/auth.css";

// function Register() {
//   const navigate = useNavigate();

//   const handleRegister = () => {
//     // 👉 ippo register click pannina dashboard
//     navigate("/dashboard");
//   };

//   return (
//     <div className="auth-wrapper">
//       <div className="auth-card">
//         <h2>Create Account</h2>

//         <input placeholder="Full Name" />
//         <input placeholder="Email" />
//         <input type="password" placeholder="Password" />

//         <button onClick={handleRegister}>
//           Register
//         </button>

//         <p className="link">
//           Already user?
//           <span onClick={() => navigate("/dashboard")}> Login</span>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Register;





// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "../styles/auth.css";

// function Register() {
//   const navigate = useNavigate();

//   const handleRegister = async (e) => {
//     e.preventDefault();

//     const email = e.target.email.value;
//     const password = e.target.password.value;

//     try {
//       const res = await axios.post(
//         "http://localhost:8082/api/auth/register",
//         { email, password }
//       );

//       alert(res.data.message);
//       navigate("/dashboard");
//     } catch (err) {
//       alert(err.response?.data?.message || "Register failed");
//     }
//   };

//   return (
//     <div className="auth-wrapper">
//       <div className="auth-card">
//         <h2>Create Account</h2>

//         <form onSubmit={handleRegister}>
//           <input name="email" type="email" placeholder="Email" required />
//           <input name="password" type="password" placeholder="Password" required />
//           <button type="submit">Register</button>
//         </form>

//         <p className="link" onClick={() => navigate("/")}>
//           Already user? <span>Login</span>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Register;




import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/register", {
        email,
        password
      });

      alert(res.data.message);
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <form onSubmit={handleRegister}>
          <h2>Register</h2>

          <input
            type="email"
            placeholder="Email"
            onChange={e => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
