// src/utils/drawingEngine.js

export const startStroke = (ctx, x, y) => {
  ctx.beginPath();
  ctx.moveTo(x, y);
};

export const continueStroke = (ctx, x, y) => {
  ctx.lineTo(x, y);
  ctx.stroke();
};

export const clearCanvas = (ctx, canvas) => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
};

export const setToolStyle = (ctx, tool) => {
  if (tool === "eraser") {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 20;
  } else {
    ctx.globalCompositeOperation = "source-over";
    ctx.lineWidth = 3;
  }
};
