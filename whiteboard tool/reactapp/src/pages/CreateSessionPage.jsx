// src/pages/CreateSessionPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createSession } from "../services/api";

const CreateSessionPage = () => {
  const [sessionName, setSessionName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleCreate = async () => {
    setError("");

    if (!sessionName) {
      setError("Session name is required");
      return;
    }

    try {
      setLoading(true);
      const created = await createSession({ sessionName });

      const id = created.id || created.sessionId;
      if (id) {
        navigate(`/whiteboard/${id}`);
      } else {
        navigate("/whiteboard");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to create session");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create a new session</h2>
        <p style={styles.subtitle}>
          Give your whiteboard a meaningful name so others can find it.
        </p>

        {error && <p style={styles.error}>{error}</p>}

        <input
          type="text"
          value={sessionName}
          onChange={(e) => setSessionName(e.target.value)}
          placeholder="e.g. UI Discussion, Sprint Planning"
          style={styles.input}
        />

        <button
          onClick={handleCreate}
          style={styles.button}
          disabled={loading}
        >
          {loading ? "Creating..." : "Create & Open"}
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          style={styles.secondaryButton}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0f172a",
    padding: "16px",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    backgroundColor: "#020617",
    borderRadius: "16px",
    padding: "24px",
    color: "#e5e7eb",
    boxShadow: "0 24px 50px rgba(15,23,42,0.8)",
  },
  title: {
    margin: 0,
    fontSize: "20px",
    fontWeight: 600,
  },
  subtitle: {
    marginTop: "6px",
    fontSize: "13px",
    color: "#9ca3af",
  },
  error: {
    marginTop: "10px",
    marginBottom: 0,
    fontSize: "13px",
    color: "#f97316",
  },
  input: {
    marginTop: "14px",
    width: "100%",
    borderRadius: "10px",
    border: "1px solid #1f2937",
    padding: "9px 10px",
    fontSize: "14px",
    outline: "none",
    backgroundColor: "#020617",
    color: "#e5e7eb",
  },
  button: {
    marginTop: "14px",
    width: "100%",
    borderRadius: "999px",
    border: "none",
    padding: "9px 10px",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    background:
      "linear-gradient(135deg, #22c55e 0%, #16a34a 50%, #22c55e 100%)",
    color: "#022c22",
  },
  secondaryButton: {
    marginTop: "10px",
    width: "100%",
    borderRadius: "999px",
    border: "1px solid #4b5563",
    padding: "8px 10px",
    fontSize: "13px",
    cursor: "pointer",
    backgroundColor: "transparent",
    color: "#e5e7eb",
  },
};

export default CreateSessionPage;
