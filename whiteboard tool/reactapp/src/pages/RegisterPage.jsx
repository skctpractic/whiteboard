import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

const RegisterPage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleRegister = async () => {
    const { name, email, password } = form;

    if (!name || !email || !password) {
      setError("All fields are required.");
      return;
    }

    try {
      const response = await registerUser(form);

      if (response?.id || response?.success) {
        navigate("/login");
      } else {
        setError("Registration failed");
      }
    } catch (err) {
      setError("Registration failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-overlay"></div>

      <div className="auth-card">
        <h1>Create Account</h1>
        <p className="subtitle">Join and start your collaboration journey</p>

        {error && <p className="error">{error}</p>}

        {/* Name */}
        <div className="input-group">
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <label>Full Name</label>
        </div>

        {/* Email */}
        <div className="input-group">
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <label>Email Address</label>
        </div>

        {/* Password */}
        <div className="input-group">
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <label>Password</label>
        </div>

        <button className="main-btn" onClick={handleRegister}>
          Create Account
        </button>

        <p className="switch-text">
          Already have an account?{" "}
          <Link to="/login" className="switch-link">
            Login
          </Link>
        </p>
      </div>

      <style>{cssCode}</style>
    </div>
  );
};

const cssCode = `
/* Same background style as your homepage */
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

/* BLUE & PURPLE overlay */
.auth-overlay {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: linear-gradient(to right, #6a11cbbb, #2575fccc);
  backdrop-filter: blur(4px);
}

/* White centered card */
.auth-card {
  position: relative;
  width: 400px;
  padding: 35px;
  background: white;
  border-radius: 16px;
  box-shadow: 0px 8px 25px rgba(0,0,0,0.25);
  animation: fadeUp 0.7s ease;
  text-align: center;
}

.auth-card h1 {
  margin: 0;
  font-size: 30px;
  font-weight: bold;
  color: #111827;
}

.subtitle {
  margin-top: 5px;
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 18px;
}

/* Floating inputs */
.input-group {
  margin-top: 20px;
  position: relative;
}

.input-group input {
  width: 100%;
  padding: 15px 12px;
  font-size: 16px;
  border-radius: 12px;
  border: 2px solid #d1d5db;
  outline: none;
  transition: 0.3s;
}

.input-group input:focus {
  border-color: #2575fc;
  box-shadow: 0 0 6px #2575fc88;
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
  padding: 0px 6px;
  font-size: 12px;
  font-weight: 600;
  color: #2575fc;
}

/* Blue button */
.main-btn {
  width: 100%;
  margin-top: 25px;
  padding: 14px;
  font-size: 18px;
  border-radius: 30px;
  border: none;
  font-weight: bold;
  background: #00eaff;
  cursor: pointer;
  transition: 0.3s;
}

.main-btn:hover {
  transform: scale(1.05);
  background: white;
}

/* Switch text */
.switch-text {
  margin-top: 12px;
  font-size: 14px;
  color: #6b7280;
}

.switch-link {
  color: #2575fc;
  font-weight: bold;
}

/* Error */
.error {
  background: #ffe1e1;
  padding: 10px;
  border-radius: 8px;
  color: #b00000;
  font-weight: 600;
  margin-bottom: 10px;
}

/* Fade animation */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(25px); }
  to { opacity: 1; transform: translateY(0); }
}
`;

export default RegisterPage;
