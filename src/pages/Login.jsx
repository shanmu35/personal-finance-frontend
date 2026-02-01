// import axios from "axios";
// import "../styles/auth.css";
// import { useNavigate, Link } from "react-router-dom";

// function Login() {
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const email = e.target.email.value;
//     const password = e.target.password.value;

//     // 🔴 DB insert idha maatha vendam
//     await axios.post("http://localhost:5000/api/login", {
//       email,
//       password,
//     });

//     // 🟢 SUCCESS → Dashboard
//     navigate("/dashboard");
//   };

//   return (
//     <div className="auth-wrapper">
//       <div className="auth-card">
//         <h2>Login</h2>

//         <form onSubmit={handleSubmit}>
//           <input name="email" type="email" placeholder="Email" required />
//           <input name="password" type="password" placeholder="Password" required />

//           <button type="submit">Login</button>
//         </form>

//         <div className="link">
//           New user? <Link to="/register">Register</Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Login;






// import { useNavigate } from "react-router-dom";
// import { useState } from "react";
// import "../styles/auth.css";

// function Login() {
//   const navigate = useNavigate();

//   // ✅ NEW: state add pannrom
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   // ✅ NEW: backend connect
//   const handleLogin = async () => {
//   try {
//     const res = await fetch("http://localhost:8081/api/auth/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password })
//     });


//       const data = await res.text();

//       if (res.ok) {
//   navigate("/dashboard");
// } else {
//   alert(data.message);
// }

//     } catch (err) {
//     alert("Server not reachable");
//   }
// };

//   return (
//     <div className="auth-wrapper">
//       <div className="auth-card">
//         <h2>Welcome Back</h2>
//         <p>Login to manage your finances</p>

//         {/* UI SAME – value + onChange mattum */}
//         <input
//           type="email"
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

//         {/* UI SAME – function change */}
//         <button onClick={handleLogin}>Login</button>

//         <p className="link">
//           New user?
//           <span onClick={() => navigate("/register")}> Register</span>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;






// import axios from "axios";
// import "../styles/auth.css";
// import { useNavigate, Link } from "react-router-dom";

// function Login() {
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const email = e.target.email.value;
//     const password = e.target.password.value;

//     // 🔴 DB insert – idha maatha vendam
//     await axios.post("http://localhost:5000 /api/login", {
//       email,
//       password,
//     });

//     // 🟢 SUCCESS → Dashboard
//     navigate("/dashboard");
//   };

//   return (
//     <div className="auth-wrapper">
//       <div className="auth-card">
//         <h2>Login</h2>

//         <form onSubmit={handleSubmit}>
//           <input name="email" type="email" placeholder="Email" required />
//           <input name="password" type="password" placeholder="Password" required />

//           <button type="submit">Login</button>
//         </form>

//         <div className="link">
//           New user? <Link to="/register">Register</Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Login;




// import axios from "axios";
// import { useNavigate, Link } from "react-router-dom";
// import "../styles/auth.css";

// function Login() {
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const email = e.target.email.value;
//     const password = e.target.password.value;

//     try {
//       const res = await axios.post(
//         "http://localhost:8082/api/auth/login",
//         { email, password }
//       );

//       alert(res.data.message);
//       navigate("/dashboard");
//     } catch (err) {
//       alert(err.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div className="auth-wrapper">
//       <div className="auth-card">
//         <h2>Login</h2>

//         <form onSubmit={handleSubmit}>
//           <input name="email" type="email" placeholder="Email" required />
//           <input name="password" type="password" placeholder="Password" required />
//           <button type="submit">Login</button>
//         </form>

//         <div className="link">
//           New user? <Link to="/register">Register</Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Login;





import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("user", JSON.stringify(res.data.data));
      navigate("/reports");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <form onSubmit={handleLogin}>
          <h2>Login</h2>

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

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
