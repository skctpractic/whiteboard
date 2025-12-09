import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    try {
      const response = await loginUser({ email, password });

      if (response?.token) {
        localStorage.setItem("token", response.token);
        navigate("/dashboard");
      } else {
        setError("Invalid credentials");
      }
    } catch {
      setError("Login failed, try again");
    }
  };

  return (
    <div className="auth-page">

      {/* Overlay */}
      <div className="auth-overlay"></div>

      <div className="auth-card">
        <h1>Welcome Back</h1>
        <p className="subtitle">Sign in to continue your collaboration</p>

        {error && <p className="error">{error}</p>}

        {/* Email */}
        <div className="input-group">
          <input 
            type="email" 
            required 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Email Address</label>
        </div>

        {/* Password */}
        <div className="input-group">
          <input 
            type="password" 
            required 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <label>Password</label>
        </div>

        <button className="main-btn" onClick={handleLogin}>Login</button>

        <p className="switch-text">
          Don’t have an account?{" "}
          <Link to="/register" className="switch-link">Create one</Link>
        </p>
      </div>

      <style>{authCSS}</style>
    </div>
  );
};

const authCSS = `
/* Page background (same as homepage style) */
.auth-page {
  height: 100vh;
  background-image: url("https://images.unsplash.com/photo-1551434678-e076c223a692");
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Blue/Purple overlay */
.auth-overlay {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: linear-gradient(to right, #6a11cbbb, #2575fccc);
  backdrop-filter: blur(4px);
}

/* Center card */
.auth-card {
  position: relative;
  width: 380px;
  background: white;
  padding: 35px;
  border-radius: 16px;
  box-shadow: 0px 8px 25px rgba(0,0,0,0.25);
  text-align: center;
  animation: fadeUp 0.8s ease;
}

.auth-card h1 {
  margin: 0;
  font-size: 32px;
  font-weight: bold;
  color: #111827;
}

.subtitle {
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 20px;
}

/* Floating input fields */
.input-group {
  margin-top: 20px;
  position: relative;
}

.input-group input {
  width: 100%;
  padding: 14px 12px;
  font-size: 16px;
  border-radius: 12px;
  border: 2px solid #d1d5db;
  outline: none;
  transition: 0.3s;
}

.input-group input:focus {
  border-color: #2575fc;
  box-shadow: 0px 0px 6px #2575fc88;
}

.input-group label {
  position: absolute;
  top: 15px;
  left: 14px;
  font-size: 14px;
  color: #6b7280;
  transition: 0.3s;
  pointer-events: none;
}

.input-group input:focus + label,
.input-group input:not(:placeholder-shown) + label {
  top: -8px;
  left: 10px;
  background: white;
  padding: 0px 5px;
  font-size: 12px;
  font-weight: 600;
  color: #2575fc;
}

/* Main Blue Button — matches homepage */
.main-btn {
  width: 100%;
  margin-top: 25px;
  padding: 14px;
  font-size: 18px;
  font-weight: bold;
  border: none;
  border-radius: 30px;
  background: #00eaff;
  cursor: pointer;
  transition: 0.3s;
}

.main-btn:hover {
  transform: scale(1.06);
  background: white;
}

/* Error */
.error {
  background: #ffe1e1;
  padding: 10px;
  border-radius: 8px;
  color: #b00000;
  margin-bottom: 12px;
  font-weight: 600;
}

/* Switch link */
.switch-text {
  margin-top: 14px;
  font-size: 14px;
  color: #6b7280;
}

.switch-link {
  color: #2575fc;
  font-weight: bold;
}

/* Animation */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
`;

export default LoginPage;
