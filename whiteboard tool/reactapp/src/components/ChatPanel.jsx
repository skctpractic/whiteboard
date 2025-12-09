// src/components/ChatPanel.jsx
import React, { useState } from "react";

const ChatPanel = ({ messages, onSend }) => {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend && onSend(text.trim());
    setText("");
  };

  return (
    <div
      style={{
        width: "260px",
        padding: "15px",
        background: "#fff",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h3 style={{ margin: 0, marginBottom: "10px" }}>Comments</h3>
      <div
        style={{
          flex: 1,
          minHeight: "120px",
          maxHeight: "200px",
          overflowY: "auto",
          marginBottom: "10px",
          border: "1px solid #eee",
          borderRadius: "6px",
          padding: "6px",
          fontSize: "13px",
        }}
      >
        {messages.length === 0 && <p>No comments yet.</p>}
        {messages.map((m, idx) => (
          <div key={idx} style={{ marginBottom: "4px" }}>
            <strong>{m.author}:</strong> {m.text}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "6px" }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a comment"
          style={{
            flex: 1,
            padding: "6px 8px",
            borderRadius: "6px",
            border: "1px solid #ddd",
            fontSize: "13px",
          }}
        />
        <button onClick={handleSend} style={btnStyle}>
          Send
        </button>
      </div>
    </div>
  );
};

const btnStyle = {
  padding: "6px 10px",
  borderRadius: "6px",
  border: "none",
  background: "#4facfe",
  color: "#fff",
  cursor: "pointer",
};

export default ChatPanel;
