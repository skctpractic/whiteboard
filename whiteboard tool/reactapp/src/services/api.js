// src/services/api.js
const API_BASE = "http://localhost:8080";

// 🔹 REGISTER USER
export const registerUser = async ({ name, email, password }) => {
  // Backend expects: username, email, password
  const payload = {
    username: name,
    email,
    password,
  };

  const response = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text();
    console.error("Register error:", text);
    throw new Error("Register failed");
  }

  return response.json();
};

// 🔹 LOGIN USER
export const loginUser = async ({ email, password }) => {
  const response = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const text = await response.text();
    console.error("Login error:", text);
    throw new Error("Login failed");
  }

  return response.json(); // { id, email, username }
};

// 🔹 CREATE SESSION
export const createSession = async ({ sessionName }) => {
  const response = await fetch(`${API_BASE}/api/sessions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionName }),
  });

  if (!response.ok) {
    const text = await response.text();
    console.error("Create session error:", text);
    throw new Error("Create session failed");
  }

  return response.json(); // expect { id, sessionName, ... }
};

// 🔹 GET ALL SESSIONS
export const getSessions = async () => {
  const response = await fetch(`${API_BASE}/api/sessions`, {
    method: "GET",
  });

  if (!response.ok) {
    const text = await response.text();
    console.error("Get sessions error:", text);
    throw new Error("Failed to fetch sessions");
  }

  return response.json(); // expect array
};
