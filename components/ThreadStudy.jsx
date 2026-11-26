import { useEffect, useRef, useState } from 'react';

// A trefoil is one continuous line. Changing the angle lets us see its crossings.
function pointOnKnot(t) {
  return {
    x: Math.sin(t) + 2 * Math.sin(2 * t),
    y: Math.cos(t) - 2 * Math.cos(2 * t),
    z: -Math.sin(3 * t),
  };
}

function drawStudy(canvas, angle, palette) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const size = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2));
  if (!size) return;
  if (canvas.width !== size) canvas.width = canvas.height = size;
  context.setTransform(size / 400, 0, 0, size / 400, 0, 0);
  context.clearRect(0, 0, 400, 400);

  // Project the 3D centerline onto paper. Draw the farthest slices first
  // so the front of the thread covers the back at each crossing.
  function project(t) {
    const { x, y, z } = pointOnKnot(t);
    const horizontal = x * Math.cos(angle) + z * Math.sin(angle);
    const depth = -x * Math.sin(angle) + z * Math.cos(angle);
    return {
      x: 202 + 49 * (horizontal * 0.94 - y * 0.34),
      y: 192 + 49 * (horizontal * 0.34 + y * 0.94),
      depth,
    };
  }
  const slices = [];
  const count = 198;
  for (let index = 0; index < count; index++) {
    const t = index * 2 * Math.PI / count;
    const center = project(t);
    const next = project(t + 0.001);
    const dx = next.x - center.x;
    const dy = next.y - center.y;
    const dz = 49 * (next.depth - center.depth);
    const tilt = Math.abs(dz) / Math.hypot(dx, dy, dz);
    slices.push({ ...center, direction: Math.atan2(dy, dx), tilt });
  }
  slices.sort((a, b) => a.depth - b.depth);
  for (const slice of slices) {
    context.beginPath();
    context.ellipse(slice.x, slice.y, Math.max(0.6, 25 * slice.tilt), 25,
      slice.direction, 0, 2 * Math.PI);
    context.fillStyle = palette.surface;
    context.fill();
    context.strokeStyle = palette.ink;
    context.lineWidth = 1.15;
    context.stroke();
  }
}

export default function ThreadStudy({ night }) {
  const canvas = useRef(null);
  const [view, setView] = useState(0);
  const currentAngle = useRef(-0.28);

  useEffect(() => {
    const surface = canvas.current;
    const target = [-0.28, 0.65, -0.85][view];
    const start = currentAngle.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const colors = getComputedStyle(surface);
    const palette = {
      surface: colors.getPropertyValue('--study-surface').trim(),
      ink: colors.getPropertyValue('--ink').trim(),
    };
    const started = performance.now();
    let frame;
    function paint(now) {
      const progress = motion.matches ? 1 : Math.min(1, (now - started) / 700);
      currentAngle.current = target + (start - target) * (1 - progress) ** 3;
      drawStudy(surface, currentAngle.current, palette);
      if (progress < 1) frame = requestAnimationFrame(paint);
    }
    frame = requestAnimationFrame(paint);
    const observer = new ResizeObserver(() => drawStudy(surface, currentAngle.current, palette));
    observer.observe(surface);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [view, night]);

  return (
    <figure className="study">
      <div className="study-field">
        <span className="registration top" aria-hidden="true">+</span>
        <span className="registration bottom" aria-hidden="true">+</span>
        <canvas ref={canvas} role="img" aria-label="A sculptural trefoil knot formed by fine black rings" />
      </div>
      <figcaption>
        <span><b className="orange-square" />Continuous thread</span>
        <button onClick={() => setView((view + 1) % 3)} aria-label="Rotate the thread study">
          Rotate <span aria-hidden="true">↻</span>
        </button>
      </figcaption>
    </figure>
  );
}
