// src/components/CollaborationToolbar.jsx
import React from "react";

const CollaborationToolbar = ({ tool, setTool }) => {
  const tools = [
    { id: "pen", label: "Pen" },
    { id: "eraser", label: "Eraser" },
  ];

  return (
    <div
      style={{
        width: "200px",
        padding: "15px",
        background: "#f8f9ff",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
    >
      <h3 style={{ margin: 0, marginBottom: "10px" }}>Tools</h3>
      {tools.map((t) => (
        <button
          key={t.id}
          onClick={() => setTool(t.id)}
          style={{
            padding: "8px 10px",
            borderRadius: "6px",
            border: tool === t.id ? "2px solid #4facfe" : "1px solid #ddd",
            background: tool === t.id ? "#e3f2ff" : "#fff",
            cursor: "pointer",
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
};

export default CollaborationToolbar;
