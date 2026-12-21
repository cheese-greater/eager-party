// Keeps a full-window canvas sharp: its pixel buffer matches the window at the screen's pixel
// density (capped at 2x to stay fast), and drawing code keeps working in plain CSS pixels.
export function keepCanvasSized(canvas, context) {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  function fitToWindow() {
    canvas.width = innerWidth * pixelRatio;
    canvas.height = innerHeight * pixelRatio;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  fitToWindow();
  addEventListener("resize", fitToWindow);
}
