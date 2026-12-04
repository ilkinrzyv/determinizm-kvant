// Minimal 3D for canvas tools (Bloch sphere, Lorenz, Stern–Gerlach): orthographic view, yaw/pitch, drag to turn.
// Physics axes: x, y horizontal, z up. No DOM access at import time.

export const camera = (yaw = -0.7, pitch = 0.32) => ({ yaw, pitch });

// → [screen x, screen y, depth]; depth > 0 is toward the viewer
export function project(cam, [x, y, z], scale, cx, cy) {
  const c = Math.cos(cam.yaw), s = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  const x1 = x * c - y * s, y1 = x * s + y * c; // y1: away from the viewer before tilting
  return [cx + x1 * scale, cy - (z * cp + y1 * sp) * scale, z * sp - y1 * cp];
}

// Stroke a projected 3D polyline; segments behind the depth plane are faint and dashed
export function stroke3d(g, pts, { color, width = 1, back = 0.3, dash = [3, 4] }) {
  g.strokeStyle = color; g.lineWidth = width;
  for (const behind of [true, false]) {
    g.globalAlpha = behind ? back : 1; g.setLineDash(behind ? dash : []); g.beginPath();
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      if ((a[2] + b[2] < 0) !== behind) continue;
      g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]);
    }
    g.stroke();
  }
  g.globalAlpha = 1; g.setLineDash([]);
}

export const circle3d = (f, n = 72) => Array.from({ length: n + 1 }, (_, i) => f((2 * Math.PI * i) / n));

// Drag on `cv` turns the camera; calls onchange(). On touch screens a swipe that starts upward or downward scrolls the
// page (pan-y); a sideways start turns the view, and the drag may then go any way.
export function dragView(cv, cam, onchange) {
  let last = null;
  cv.style.touchAction = "pan-y pinch-zoom";
  cv.addEventListener("pointercancel", () => { last = null; });
  cv.addEventListener("pointerdown", (e) => { last = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", (e) => {
    if (!last || !e.buttons) return;
    cam.yaw += (e.clientX - last[0]) * 0.01;
    cam.pitch = Math.max(-1.3, Math.min(1.3, cam.pitch + (e.clientY - last[1]) * 0.01));
    last = [e.clientX, e.clientY]; onchange();
  });
  cv.addEventListener("pointerup", () => { last = null; });
}
