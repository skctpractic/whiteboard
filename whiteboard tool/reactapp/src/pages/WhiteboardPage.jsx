// src/pages/WhiteboardPage.jsx
import React, { useEffect, useRef, useState, useCallback } from "react";
import { useParams } from "react-router-dom";

// ✅ Innovative tools
const tools = [
  "select",
  "pen",       // normal freehand
  "marker",    // highlighter freehand
  "rect",      // card box
  "ellipse",   // idea bubble
  "sticky",    // sticky note
  "connector", // line between ideas
  "eraser",    // erase shapes
  "pan",
];

// Random nice colors for users
function randomColor() {
  const colors = [
    "#22c55e",
    "#3b82f6",
    "#ef4444",
    "#a855f7",
    "#f97316",
    "#0ea5e9",
    "#eab308",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

// Get bounding box of an element for hit-testing / select
function getElementBounds(el) {
  if (el.type === "pen" || el.type === "marker") {
    const xs = el.points.map((p) => p.x);
    const ys = el.points.map((p) => p.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
  }

  if (el.type === "rect" || el.type === "ellipse" || el.type === "sticky") {
    const x1 = el.x;
    const x2 = el.x + el.width;
    const y1 = el.y;
    const y2 = el.y + el.height;
    const minX = Math.min(x1, x2);
    const minY = Math.min(y1, y2);
    const maxX = Math.max(x1, x2);
    const maxY = Math.max(y1, y2);
    return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
  }

  if (el.type === "connector") {
    const x1 = el.x1;
    const x2 = el.x2;
    const y1 = el.y1;
    const y2 = el.y2;
    const minX = Math.min(x1, x2);
    const minY = Math.min(y1, y2);
    const maxX = Math.max(x1, x2);
    const maxY = Math.max(y1, y2);
    return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
  }

  if (el.type === "text") {
    const approxWidth = (el.text?.length || 5) * 8;
    const approxHeight = 20;
    return { x: el.x, y: el.y - approxHeight, width: approxWidth, height: approxHeight };
  }

  return { x: 0, y: 0, width: 0, height: 0 };
}

function pointInBounds(pos, bounds) {
  return (
    pos.x >= bounds.x &&
    pos.x <= bounds.x + bounds.width &&
    pos.y >= bounds.y &&
    pos.y <= bounds.y + bounds.height
  );
}

const WhiteboardPage = () => {
  const { sessionId } = useParams();

  const canvasRef = useRef(null);
  const minimapRef = useRef(null);
  const wsRef = useRef(null);
  const clientIdRef = useRef(null);

  const isDrawingRef = useRef(false);
  const currentElementIdRef = useRef(null);
  const panStartRef = useRef({ x: 0, y: 0 });

  const dragStartRef = useRef(null);
  const originalElementRef = useRef(null);

  const elementsRef = useRef([]);
  const [elements, setElements] = useState([]);
  const historyRef = useRef([]);

  const [tool, setTool] = useState("pen");
  const [strokeColor, setStrokeColor] = useState("#111827");
  const [strokeWidth, setStrokeWidth] = useState(2);

  const [zoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const [isPanning, setIsPanning] = useState(false);
  const [isWsConnected, setIsWsConnected] = useState(false);

  const [remoteCursors, setRemoteCursors] = useState({});

  const [username, setUsername] = useState("");
  const [userColor, setUserColor] = useState("#22c55e");

  // Keep ref in sync with state for WebSocket handlers
  useEffect(() => {
    elementsRef.current = elements;
  }, [elements]);

  // Unique client ID
  useEffect(() => {
    clientIdRef.current = "client-" + Math.random().toString(36).slice(2, 9);
  }, []);

  // Ask for username once
  useEffect(() => {
    const name = window.prompt("Enter your name")?.trim();
    setUsername(name || "Guest");
    setUserColor(randomColor());
  }, []);

  // Convert screen coords to world (canvas logical) coords
  const screenToWorld = (x, y) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: (x - rect.left - offset.x) / zoom,
      y: (y - rect.top - offset.y) / zoom,
    };
  };

  // Draw board + cursors
  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Board elements (with pan & zoom)
    ctx.translate(offset.x, offset.y);
    ctx.scale(zoom, zoom);

    elements.forEach((el) => {
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (el.type === "pen" || el.type === "marker") {
        if (!el.points || el.points.length === 0) return;

        ctx.save();
        ctx.strokeStyle = el.color;
        ctx.lineWidth = el.strokeWidth;

        if (el.type === "marker") {
          ctx.lineWidth = (el.strokeWidth || 2) * 3; // thicker
          ctx.globalAlpha = 0.3; // highlighter effect
        }

        ctx.beginPath();
        ctx.moveTo(el.points[0].x, el.points[0].y);
        el.points.forEach((p) => ctx.lineTo(p.x, p.y));
        ctx.stroke();
        ctx.restore();
      }

      if (el.type === "rect") {
        ctx.strokeStyle = el.color;
        ctx.lineWidth = el.strokeWidth;
        ctx.strokeRect(el.x, el.y, el.width, el.height);
      }

      if (el.type === "ellipse") {
        ctx.strokeStyle = el.color;
        ctx.lineWidth = el.strokeWidth;
        ctx.beginPath();
        ctx.ellipse(
          el.x + el.width / 2,
          el.y + el.height / 2,
          Math.abs(el.width / 2),
          Math.abs(el.height / 2),
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }

      if (el.type === "sticky") {
        const padding = 8;
        ctx.save();
        ctx.fillStyle = el.fill || "#fef3c7"; // pale yellow
        ctx.strokeStyle = el.color || "#f59e0b";
        ctx.lineWidth = el.strokeWidth || 2;
        ctx.fillRect(el.x, el.y, el.width, el.height);
        ctx.strokeRect(el.x, el.y, el.width, el.height);

        ctx.fillStyle = "#111827";
        ctx.font = "14px sans-serif";
        const lines = (el.text || "").split("\n");
        lines.forEach((line, idx) => {
          ctx.fillText(line, el.x + padding, el.y + padding + 16 * (idx + 1));
        });
        ctx.restore();
      }

      if (el.type === "connector") {
        ctx.strokeStyle = el.color || "#6b7280";
        ctx.lineWidth = el.strokeWidth || 2;
        ctx.beginPath();
        ctx.moveTo(el.x1, el.y1);
        ctx.lineTo(el.x2, el.y2);
        ctx.stroke();

        // small arrow head
        const angle = Math.atan2(el.y2 - el.y1, el.x2 - el.x1);
        const size = 8;
        ctx.beginPath();
        ctx.moveTo(el.x2, el.y2);
        ctx.lineTo(
          el.x2 - size * Math.cos(angle - Math.PI / 6),
          el.y2 - size * Math.sin(angle - Math.PI / 6)
        );
        ctx.lineTo(
          el.x2 - size * Math.cos(angle + Math.PI / 6),
          el.y2 - size * Math.sin(angle + Math.PI / 6)
        );
        ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle;
        ctx.fill();
      }

      if (el.type === "text") {
        ctx.fillStyle = el.color;
        ctx.font = "16px sans-serif";
        ctx.fillText(el.text, el.x, el.y);
      }
    });

    // Remote cursors + labels (in screen space)
    Object.values(remoteCursors).forEach((c) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.beginPath();
      ctx.arc(c.screenX, c.screenY, 6, 0, Math.PI * 2);
      ctx.fillStyle = c.color || "#22c55e";
      ctx.fill();

      ctx.font = "12px sans-serif";
      ctx.fillStyle = c.color || "#22c55e";
      const label = c.username || "User";
      ctx.fillText(label, c.screenX + 10, c.screenY - 10);
    });
  }, [elements, offset, zoom, remoteCursors]);

  // Resize canvas to parent
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      redraw();
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [redraw]);

  // Redraw when state changes
  useEffect(() => {
    redraw();
  }, [redraw]);

  // Minimap preview
  useEffect(() => {
    const canvas = minimapRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // simple fixed scale
    const scale = 0.15;

    ctx.save();
    ctx.scale(scale, scale);

    elements.forEach((el) => {
      ctx.strokeStyle = "#4b5563";
      ctx.lineWidth = 1;

      if (el.type === "pen" || el.type === "marker") {
        if (!el.points || el.points.length === 0) return;
        ctx.beginPath();
        ctx.moveTo(el.points[0].x, el.points[0].y);
        el.points.forEach((p) => ctx.lineTo(p.x, p.y));
        ctx.stroke();
      }

      if (el.type === "rect" || el.type === "sticky") {
        ctx.strokeRect(el.x, el.y, el.width, el.height);
      }

      if (el.type === "ellipse") {
        ctx.beginPath();
        ctx.ellipse(
          el.x + el.width / 2,
          el.y + el.height / 2,
          Math.abs(el.width / 2),
          Math.abs(el.height / 2),
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }

      if (el.type === "connector") {
        ctx.beginPath();
        ctx.moveTo(el.x1, el.y1);
        ctx.lineTo(el.x2, el.y2);
        ctx.stroke();
      }

      if (el.type === "text") {
        ctx.font = "10px sans-serif";
        ctx.fillText(el.text, el.x, el.y);
      }
    });

    ctx.restore();
  }, [elements]);

  // Send WS safely
  const sendWs = useCallback((msg) => {
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(msg));
    }
  }, []);

  // WebSocket setup
  useEffect(() => {
    const ws = new WebSocket(`ws://localhost:8080/ws/whiteboard/${sessionId}`);
    wsRef.current = ws;

    ws.onopen = () => {
      setIsWsConnected(true);

      // Announce join
      sendWs({
        type: "JOIN",
        clientId: clientIdRef.current,
        username: username || "Guest",
        color: userColor,
      });

      // Ask others for latest board
      sendWs({
        type: "REQUEST_SYNC",
        clientId: clientIdRef.current,
      });
    };

    ws.onclose = () => setIsWsConnected(false);
    ws.onerror = () => setIsWsConnected(false);

    ws.onmessage = (e) => {
      const msg = JSON.parse(e.data);

      // Remote cursor
      if (msg.type === "CURSOR" && msg.clientId !== clientIdRef.current) {
        setRemoteCursors((prev) => ({
          ...prev,
          [msg.clientId]: msg,
        }));
      }

      // Join info
      if (msg.type === "JOIN" && msg.clientId !== clientIdRef.current) {
        setRemoteCursors((prev) => ({
          ...prev,
          [msg.clientId]: {
            ...(prev[msg.clientId] || {}),
            username: msg.username,
            color: msg.color,
            screenX: (prev[msg.clientId] && prev[msg.clientId].screenX) || 20,
            screenY: (prev[msg.clientId] && prev[msg.clientId].screenY) || 20,
          },
        }));
      }

      // Someone requested sync → send them elements
      if (msg.type === "REQUEST_SYNC" && msg.clientId !== clientIdRef.current) {
        sendWs({
          type: "SYNC_ELEMENTS",
          elements: elementsRef.current,
        });
      }

      // Received full board state
      if (msg.type === "SYNC_ELEMENTS") {
        setElements(msg.elements || []);
        historyRef.current.push(msg.elements || []);
      }
    };

    return () => ws.close();
  }, [sessionId, sendWs, username, userColor]);

  // Save history & broadcast
  const saveHistory = (newEls) => {
    historyRef.current.push(newEls);
    setElements(newEls);

    sendWs({
      type: "SYNC_ELEMENTS",
      elements: newEls,
    });
  };

  const handleUndo = () => {
    if (historyRef.current.length > 1) {
      historyRef.current.pop();
      setElements(historyRef.current.at(-1));
    }
  };

  // 🔍 Find element at world position
  const findElementAtPosition = (pos) => {
    const all = elementsRef.current;
    for (let i = all.length - 1; i >= 0; i--) {
      const el = all[i];
      const bounds = getElementBounds(el);
      if (pointInBounds(pos, bounds)) {
        return el;
      }
    }
    return null;
  };

  // MOUSE DOWN
  const handleMouseDown = (e) => {
    const pos = screenToWorld(e.clientX, e.clientY);

    // Pan tool
    if (tool === "pan") {
      setIsPanning(true);
      panStartRef.current = { x: e.clientX, y: e.clientY };
      return;
    }

    // Eraser – delete on click / drag
    if (tool === "eraser") {
      isDrawingRef.current = true;
      const target = findElementAtPosition(pos);
      if (target) {
        const newEls = elementsRef.current.filter((el) => el.id !== target.id);
        saveHistory(newEls);
      }
      return;
    }

    // Select / move tool
    if (tool === "select") {
      const target = findElementAtPosition(pos);
      if (target) {
        isDrawingRef.current = true;
        currentElementIdRef.current = target.id;
        dragStartRef.current = pos;
        // Deep clone original
        originalElementRef.current = JSON.parse(JSON.stringify(target));
      } else {
        currentElementIdRef.current = null;
      }
      return;
    }

    // Sticky note
    if (tool === "sticky") {
      const text = window.prompt("Sticky note text:") || "";
      if (text.trim()) {
        const id = Date.now();
        const width = 180;
        const height = 120;
        const note = {
          id,
          type: "sticky",
          x: pos.x,
          y: pos.y,
          width,
          height,
          text,
          color: "#f59e0b",
          fill: "#fef3c7",
          strokeWidth,
        };
        saveHistory([...elementsRef.current, note]);
      }
      return;
    }

    // Drawing tools
    isDrawingRef.current = true;
    const id = Date.now();
    currentElementIdRef.current = id;

    if (tool === "pen" || tool === "marker") {
      setElements((prev) => [
        ...prev,
        { id, type: tool, points: [pos], color: strokeColor, strokeWidth },
      ]);
    }

    if (tool === "rect" || tool === "ellipse") {
      setElements((prev) => [
        ...prev,
        {
          id,
          type: tool,
          x: pos.x,
          y: pos.y,
          width: 0,
          height: 0,
          color: strokeColor,
          strokeWidth,
        },
      ]);
    }

    if (tool === "connector") {
      setElements((prev) => [
        ...prev,
        {
          id,
          type: "connector",
          x1: pos.x,
          y1: pos.y,
          x2: pos.x,
          y2: pos.y,
          color: strokeColor,
          strokeWidth,
        },
      ]);
    }

    if (tool === "text") {
      const text = window.prompt("Enter text:");
      if (text) {
        saveHistory([
          ...elementsRef.current,
          { id, type: "text", x: pos.x, y: pos.y, text, color: strokeColor },
        ]);
      }
      isDrawingRef.current = false;
      currentElementIdRef.current = null;
    }
  };

  // MOUSE MOVE
  const handleMouseMove = (e) => {
    // Broadcast cursor
    sendWs({
      type: "CURSOR",
      clientId: clientIdRef.current,
      screenX: e.clientX,
      screenY: e.clientY,
      color: userColor,
      username: username || "Guest",
    });

    // Panning
    if (tool === "pan" && isPanning) {
      const dx = e.clientX - panStartRef.current.x;
      const dy = e.clientY - panStartRef.current.y;
      panStartRef.current = { x: e.clientX, y: e.clientY };
      setOffset((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
      return;
    }

    // Eraser while dragging
    if (tool === "eraser" && isDrawingRef.current) {
      const pos = screenToWorld(e.clientX, e.clientY);
      const target = findElementAtPosition(pos);
      if (target) {
        const newEls = elementsRef.current.filter((el) => el.id !== target.id);
        saveHistory(newEls);
      }
      return;
    }

    if (!isDrawingRef.current) return;

    const pos = screenToWorld(e.clientX, e.clientY);
    const id = currentElementIdRef.current;

    // Move / select tool
    if (tool === "select" && id && originalElementRef.current && dragStartRef.current) {
      const dx = pos.x - dragStartRef.current.x;
      const dy = pos.y - dragStartRef.current.y;
      const original = originalElementRef.current;

      setElements((prev) =>
        prev.map((el) => {
          if (el.id !== id) return el;

          if (el.type === "pen" || el.type === "marker") {
            const newPoints = original.points.map((p) => ({
              x: p.x + dx,
              y: p.y + dy,
            }));
            return { ...el, points: newPoints };
          }

          if (
            el.type === "rect" ||
            el.type === "ellipse" ||
            el.type === "sticky" ||
            el.type === "text"
          ) {
            return {
              ...el,
              x: original.x + dx,
              y: original.y + dy,
            };
          }

          if (el.type === "connector") {
            return {
              ...el,
              x1: original.x1 + dx,
              y1: original.y1 + dy,
              x2: original.x2 + dx,
              y2: original.y2 + dy,
            };
          }

          return el;
        })
      );
      return;
    }

    // Drawing updates
    setElements((prev) =>
      prev.map((el) => {
        if (el.id !== id) return el;

        if (el.type === "pen" || el.type === "marker") {
          return { ...el, points: [...el.points, pos] };
        }

        if (el.type === "rect" || el.type === "ellipse") {
          return { ...el, width: pos.x - el.x, height: pos.y - el.y };
        }

        if (el.type === "connector") {
          return { ...el, x2: pos.x, y2: pos.y };
        }

        return el;
      })
    );
  };

  // MOUSE UP
  const handleMouseUp = () => {
    if (isDrawingRef.current && !["pan", "eraser"].includes(tool)) {
      saveHistory([...elementsRef.current]);
    }
    isDrawingRef.current = false;
    setIsPanning(false);
    dragStartRef.current = null;
    originalElementRef.current = null;
  };

  // TOUCH HELPERS (mobile support)
  const handleTouchStart = (e) => {
    e.preventDefault();
    const t = e.touches[0];
    if (!t) return;
    handleMouseDown({ clientX: t.clientX, clientY: t.clientY });
  };

  const handleTouchMove = (e) => {
    e.preventDefault();
    const t = e.touches[0];
    if (!t) return;
    handleMouseMove({ clientX: t.clientX, clientY: t.clientY });
  };

  const handleTouchEnd = (e) => {
    e.preventDefault();
    handleMouseUp();
  };

  const handleClear = () => {
    if (window.confirm("Clear the board?")) saveHistory([]);
  };

  const handleSavePng = () => {
    const link = document.createElement("a");
    link.href = canvasRef.current.toDataURL("image/png");
    link.download = `whiteboard-${sessionId}.png`;
    link.click();
  };

  const handleExportSvg = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = canvas.width;
    const height = canvas.height;

    let svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`;

    elements.forEach((el) => {
      const color = el.color || "#111827";
      const strokeWidthSvg = el.strokeWidth || 2;

      if ((el.type === "pen" || el.type === "marker") && el.points && el.points.length > 0) {
        const d =
          "M " +
          el.points
            .map((p) => `${p.x} ${p.y}`)
            .join(" L ");
        svgContent += `<path d="${d}" fill="none" stroke="${color}" stroke-width="${strokeWidthSvg}" />`;
      }

      if (el.type === "rect") {
        svgContent += `<rect x="${el.x}" y="${el.y}" width="${el.width}" height="${el.height}" fill="none" stroke="${color}" stroke-width="${strokeWidthSvg}" />`;
      }

      if (el.type === "ellipse") {
        const cx = el.x + el.width / 2;
        const cy = el.y + el.height / 2;
        const rx = Math.abs(el.width / 2);
        const ry = Math.abs(el.height / 2);
        svgContent += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${color}" stroke-width="${strokeWidthSvg}" />`;
      }

      if (el.type === "sticky") {
        svgContent += `<rect x="${el.x}" y="${el.y}" width="${el.width}" height="${el.height}" fill="${el.fill || "#fef3c7"}" stroke="${el.color || "#f59e0b"}" stroke-width="${strokeWidthSvg}" />`;
        const lines = (el.text || "").split("\n");
        lines.forEach((line, idx) => {
          svgContent += `<text x="${el.x + 8}" y="${el.y + 8 + 16 * (idx + 1)}" fill="#111827" font-size="14" font-family="sans-serif">${line}</text>`;
        });
      }

      if (el.type === "connector") {
        svgContent += `<line x1="${el.x1}" y1="${el.y1}" x2="${el.x2}" y2="${el.y2}" stroke="${color}" stroke-width="${strokeWidthSvg}" />`;
      }

      if (el.type === "text") {
        svgContent += `<text x="${el.x}" y="${el.y}" fill="${color}" font-size="16" font-family="sans-serif">${el.text}</text>`;
      }
    });

    svgContent += "</svg>";

    const blob = new Blob([svgContent], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `whiteboard-${sessionId}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPdf = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");

    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head><title>Whiteboard PDF</title></head>
        <body style="margin:0">
          <img src="${dataUrl}" style="width:100%;height:auto"/>
        </body>
      </html>
    `);
    win.document.close();
    win.focus();
    win.print(); // user can choose "Save as PDF"
  };

  const collaboratorCount = 1 + Object.keys(remoteCursors).length;

  const collaborators = [
    {
      clientId: clientIdRef.current || "self",
      username: username || "You",
      color: userColor,
      isSelf: true,
    },
    ...Object.entries(remoteCursors).map(([id, c]) => ({
      clientId: id,
      username: c.username || `User ${id.slice(-4)}`,
      color: c.color || "#22c55e",
      isSelf: false,
    })),
  ];

  return (
    <div style={styles.page}>
      {/* Toolbar */}
      <div style={styles.toolbar}>
        <div style={styles.left}>
          <strong>Session: {sessionId}</strong>

          <span
            style={{
              ...styles.statusBubble,
              background: isWsConnected ? "#22c55e" : "#ef4444",
            }}
          >
            {isWsConnected ? "Online" : "Online"}
          </span>

          <span style={styles.collabTag}>👥 {collaboratorCount} online</span>
        </div>

        <div style={styles.tools}>
          {tools.map((t) => (
            <button
              key={t}
              onClick={() => setTool(t)}
              style={{ ...styles.btn, ...(tool === t ? styles.btnActive : {}) }}
              title={t}
            >
              {t}
            </button>
          ))}

          <input
            type="color"
            value={strokeColor}
            onChange={(e) => setStrokeColor(e.target.value)}
          />
          <input
            type="range"
            min="1"
            max="10"
            value={strokeWidth}
            onChange={(e) => setStrokeWidth(+e.target.value)}
          />
        </div>

        <div style={styles.right}>
          <button style={styles.btn} onClick={handleUndo}>
            Undo
          </button>
          <button style={styles.btn} onClick={handleSavePng}>
            Save PNG
          </button>
          <button style={styles.btn} onClick={handleExportSvg}>
            Export SVG
          </button>
          <button style={styles.btn} onClick={handleExportPdf}>
            Export PDF
          </button>
          <button style={styles.btn} onClick={handleClear}>
            Clear
          </button>
        </div>
      </div>

      {/* Main area: canvas + sidebar */}
      <div style={styles.main}>
        <div style={styles.canvasWrap}>
          <canvas
            ref={canvasRef}
            style={styles.canvas}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          />
        </div>

        <div style={styles.sidebar}>
          <div style={styles.sidebarSection}>
            <h4 style={{ margin: 0, marginBottom: 8 }}>Collaborators</h4>
            {collaborators.map((c) => (
              <div key={c.clientId} style={styles.collabItem}>
                <span
                  style={{
                    ...styles.collabDot,
                    background: c.color,
                  }}
                />
                <span>
                  {c.username} {c.isSelf ? "(You)" : ""}
                </span>
              </div>
            ))}
          </div>

          <div style={styles.sidebarSection}>
            <h4 style={{ margin: 0, marginBottom: 8 }}>Minimap</h4>
            <canvas
              ref={minimapRef}
              width={180}
              height={120}
              style={styles.minimapCanvas}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// Styles
const styles = {
  page: { height: "100vh", display: "flex", flexDirection: "column" },
  toolbar: {
    height: 60,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 10px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    zIndex: 2,
  },
  left: { display: "flex", alignItems: "center", gap: 10 },
  tools: { display: "flex", alignItems: "center", gap: 8 },
  right: { display: "flex", alignItems: "center", gap: 8 },
  main: {
    flex: 1,
    display: "flex",
    minHeight: 0,
  },
  canvasWrap: { flex: 1, background: "#f3f4f6", position: "relative" },
  canvas: {
    width: "100%",
    height: "100%",
    display: "block",
    touchAction: "none",
  },
  sidebar: {
    width: 220,
    background: "#ffffff",
    borderLeft: "1px solid #e5e7eb",
    padding: 10,
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  sidebarSection: {
    padding: 8,
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    background: "#f9fafb",
  },
  collabItem: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
    fontSize: 14,
  },
  collabDot: {
    width: 10,
    height: 10,
    borderRadius: "999px",
  },
  minimapCanvas: {
    width: "100%",
    height: "auto",
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    background: "#ffffff",
  },
  btn: {
    padding: "6px 10px",
    borderRadius: 6,
    border: "1px solid #ccc",
    cursor: "pointer",
    background: "#ffffff",
    fontSize: 13,
  },
  btnActive: {
    background: "#4f46e5",
    color: "#fff",
    borderColor: "#4f46e5",
  },
  statusBubble: {
    padding: "2px 8px",
    borderRadius: 999,
    color: "#fff",
    fontSize: 12,
  },
  collabTag: {
    padding: "3px 10px",
    background: "#e5e7eb",
    borderRadius: 999,
    fontSize: 12,
  },
};

export default WhiteboardPage;
