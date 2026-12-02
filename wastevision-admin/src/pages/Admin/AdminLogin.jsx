
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function handleLogin(event) {
    event.preventDefault();

    navigate("/admin/dashboard");
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">♻️</div>

        <h1>WasteVision AI</h1>
        <p className="subtitle">Admin Portal</p>

        <h2>Welcome Back!</h2>

        <p className="description">
          Sign in to manage smart waste operations.
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Sign In</button>
        </form>

        <p className="footer">
          Smart Monitoring. Cleaner Cities.
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
