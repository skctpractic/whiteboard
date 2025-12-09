// src/utils/websocket.js

// 🔧 CHANGE THIS TO MATCH YOUR BACKEND LATER
const WS_URL = "ws://localhost:8080/ws"; // <-- update if your backend is different

export const createWhiteboardSocket = (sessionId, onMessage) => {
  const socket = new WebSocket(`${WS_URL}?sessionId=${sessionId}`);

  socket.onopen = () => {
    console.log("WebSocket connected");
  };

  socket.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      onMessage && onMessage(data);
    } catch (e) {
      console.error("Invalid WS data", e);
    }
  };

  socket.onerror = (err) => {
    console.error("WebSocket error", err);
  };

  socket.onclose = () => {
    console.log("WebSocket closed");
  };

  const send = (message) => {
    if (socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(message));
    }
  };

  return { socket, send };
};
