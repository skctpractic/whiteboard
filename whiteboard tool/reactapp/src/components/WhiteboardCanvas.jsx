// src/components/WhiteboardCanvas.jsx
import React, { useRef, useEffect, useState } from "react";
import { startStroke, continueStroke, clearCanvas, setToolStyle } from "../utils/drawingEngine";

const WhiteboardCanvas = ({ tool = "pen", onDraw }) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [ctx, setCtx] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const context = canvas.getContext("2d");
    context.lineCap = "round";
    context.strokeStyle = "#000000";
    setCtx(context);
  }, []);

  useEffect(() => {
    if (ctx) {
      setToolStyle(ctx, tool);
    }
  }, [tool, ctx]);

  const getCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseDown = (e) => {
    if (!ctx) return;
    const { x, y } = getCoords(e);
    startStroke(ctx, x, y);
    setIsDrawing(true);
  };

  const handleMouseMove = (e) => {
    if (!ctx || !isDrawing) return;
    const { x, y } = getCoords(e);
    continueStroke(ctx, x, y);
    onDraw && onDraw({ x, y, tool });
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  const handleClear = () => {
    if (!ctx || !canvasRef.current) return;
    clearCanvas(ctx, canvasRef.current);
    onDraw && onDraw({ type: "clear" });
  };

  const handleSave = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = "whiteboard.png";
    link.click();
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <div
        ref={canvasRef}
        style={{
          flex: 1,
          border: "1px solid #ddd",
          borderRadius: "10px",
          background: "#fff",
          cursor: tool === "eraser" ? "crosshair" : "pointer",
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseUp}
        onMouseUp={handleMouseUp}
      >
        <canvas style={{ width: "100%", height: "100%" }} />
      </div>

      <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
        <button onClick={handleClear} style={btnStyle}>
          Clear
        </button>
        <button onClick={handleSave} style={btnStyle}>
          Save Image
        </button>
      </div>
    </div>
  );
};

const btnStyle = {
  padding: "8px 14px",
  borderRadius: "6px",
  border: "none",
  background: "#4facfe",
  color: "#fff",
  cursor: "pointer",
  fontSize: "14px",
};

export default WhiteboardCanvas;
