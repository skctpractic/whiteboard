// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";        // ⭐ NEW PREMIUM HOMEPAGE
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import WhiteboardPage from "./pages/WhiteboardPage";

function App() {
  return (
    <Router>
      <Routes>

        {/* ---------- PREMIUM HOMEPAGE ---------- */}
        <Route path="/" element={<HomePage />} />

        {/* ---------- AUTH ROUTES ---------- */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* ---------- DASHBOARD ---------- */}
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* ---------- WHITEBOARD ---------- */}
        <Route path="/whiteboard/:sessionId" element={<WhiteboardPage />} />

      </Routes>
    </Router>
  );
}

export default App;
