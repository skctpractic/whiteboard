// src/components/CollaboratorList.jsx
import React from "react";

const CollaboratorList = ({ collaborators }) => {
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
        gap: "6px",
      }}
    >
      <h3 style={{ margin: 0, marginBottom: "10px" }}>Collaborators</h3>
      {collaborators.length === 0 && <p style={{ fontSize: "13px" }}>Only you are here.</p>}
      {collaborators.map((c) => (
        <div key={c.id} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#4caf50",
            }}
          />
          <span style={{ fontSize: "14px" }}>{c.name}</span>
        </div>
      ))}
    </div>
  );
};

export default CollaboratorList;
