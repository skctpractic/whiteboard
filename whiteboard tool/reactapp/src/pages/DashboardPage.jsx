import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = "http://localhost:8080/api";

const DashboardPage = () => {
  const navigate = useNavigate();

  const [sessionName, setSessionName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // CREATE SESSION
  const handleCreateSession = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/sessions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionName }),
      });

      if (!response.ok) throw new Error("Failed");

      const data = await response.json();
      navigate(`/whiteboard/${data.id}`);

    } catch {
      setErrorMsg("Failed to create session.");
    } finally {
      setLoading(false);
    }
  };

  // JOIN SESSION
  const handleJoinSession = (e) => {
    e.preventDefault();
    if (!joinCode.trim()) {
      setErrorMsg("Meeting code required");
      return;
    }
    navigate(`/whiteboard/${joinCode.trim()}`);
  };

  return (
    <div className="dash-page">

      {/* Overlay */}
      <div className="dash-overlay"></div>

      <div className="dash-container">

        {/* CREATE CARD */}
        <div className="dash-card">
          <h2>Create Session</h2>

          <form onSubmit={handleCreateSession}>
            <div className="input-group">
              <input
                type="text"
                required
                value={sessionName}
                onChange={(e) => setSessionName(e.target.value)}
              />
              <label>Session Name</label>
            </div>

            <button className="main-btn" type="submit">
              {loading ? "Creating..." : "Create Session"}
            </button>
          </form>

          {errorMsg && <p className="error">{errorMsg}</p>}
        </div>

        {/* JOIN CARD */}
        <div className="dash-card">
          <h2>Join Session</h2>

          <form onSubmit={handleJoinSession}>
            <div className="input-group">
              <input
                type="text"
                required
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value)}
              />
              <label>Meeting Code</label>
            </div>

            <button className="join-btn" type="submit">
              Join Session
            </button>
          </form>

          {errorMsg && <p className="error">{errorMsg}</p>}
        </div>

      </div>

      <style>{cssStyles}</style>
    </div>
  );
};

const cssStyles = `
/* PAGE BACKGROUND */
.dash-page {
  height: 100vh;
  background-image: url("https://images.unsplash.com/photo-1551434678-e076c223a692");
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* BLUE-PURPLE OVERLAY */
.dash-overlay {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: linear-gradient(to right, #6a11cbbb, #2575fccc);
  backdrop-filter: blur(4px);
}

/* FLEX CONTAINER */
.dash-container {
  position: relative;
  display: flex;
  gap: 40px;
  animation: fadeUp 0.8s ease;
}

/* GLASS CARDS */
.dash-card {
  width: 350px;
  padding: 28px;
  background: rgba(255,255,255,0.15);
  backdrop-filter: blur(10px);
  border-radius: 18px;
  border: 1px solid rgba(255,255,255,0.3);
  box-shadow: 0px 12px 30px rgba(0,0,0,0.25);
  text-align: center;
  color: white;
}

.dash-card h2 {
  font-size: 26px;
  margin-bottom: 15px;
  font-weight: 700;
}

/* INPUT GROUP */
.input-group {
  position: relative;
  margin-top: 20px;
}

.input-group input {
  width: 100%;
  padding: 14px 12px;
  font-size: 15px;
  border-radius: 12px;
  border: 2px solid #d1d5db;
  outline: none;
}

.input-group input:focus {
  border-color: #00eaff;
  box-shadow: 0 0 6px #00eaff80;
}

.input-group label {
  position: absolute;
  top: 14px;
  left: 14px;
  font-size: 14px;
  color: #e4e4e4;
  transition: 0.3s;
  pointer-events: none;
}

.input-group input:focus + label,
.input-group input:not(:placeholder-shown) + label {
  top: -8px;
  left: 10px;
  padding: 0 6px;
  background: rgba(0,0,0,0.3);
  font-size: 12px;
  border-radius: 4px;
}

/* BUTTONS */
.main-btn {
  width: 100%;
  padding: 14px;
  margin-top: 22px;
  background: #00eaff;
  border: none;
  border-radius: 30px;
  font-weight: bold;
  font-size: 17px;
  cursor: pointer;
  transition: 0.3s;
}

.main-btn:hover {
  background: white;
  transform: scale(1.05);
}

.join-btn {
  width: 100%;
  padding: 14px;
  margin-top: 22px;
  background: #16a34a;
  border: none;
  border-radius: 30px;
  font-weight: bold;
  font-size: 17px;
  cursor: pointer;
  transition: 0.3s;
}

.join-btn:hover {
  background: #22c55e;
  transform: scale(1.05);
}

/* ERROR TEXT */
.error {
  margin-top: 10px;
  background: #ffe1e1;
  color: #b00000;
  padding: 8px;
  border-radius: 8px;
  font-weight: 600;
}

/* ANIMATION */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(25px); }
  to { opacity: 1; transform: translateY(0); }
}
`;

export default DashboardPage;
