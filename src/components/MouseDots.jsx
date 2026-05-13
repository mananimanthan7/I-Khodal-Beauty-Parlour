import { useEffect, useRef } from 'react';

// 3 trailing dots behind cursor
const TRAIL = [
  { delay: 0,   size: 5,   alpha: 0.85 }, // dot 1 — closest to cursor
  { delay: 80,  size: 3.5, alpha: 0.55 }, // dot 2 — middle
  { delay: 160, size: 2,   alpha: 0.30 }, // dot 3 — farthest
];

export default function MouseDots() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  // History of mouse positions with timestamps
  const historyRef = useRef([]);
  const isInsideRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function onMouseMove(e) {
      isInsideRef.current = true;
      historyRef.current.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      // Keep only last 500ms of history
      const cutoff = performance.now() - 500;
      historyRef.current = historyRef.current.filter(p => p.t > cutoff);
    }

    // Mouse left the browser window — clear history so dots vanish
    function onMouseLeave() {
      isInsideRef.current = false;
      historyRef.current = [];
    }

    // Get interpolated position from history at `delay` ms ago
    function getPosAt(delayMs) {
      const now = performance.now();
      const target = now - delayMs;
      const h = historyRef.current;
      if (h.length === 0) return null;
      if (h[0].t > target) return { x: h[0].x, y: h[0].y };
      for (let i = h.length - 1; i >= 0; i--) {
        if (h[i].t <= target) {
          const next = h[i + 1];
          if (!next) return { x: h[i].x, y: h[i].y };
          // Lerp between h[i] and next
          const t = (target - h[i].t) / (next.t - h[i].t);
          return {
            x: h[i].x + (next.x - h[i].x) * t,
            y: h[i].y + (next.y - h[i].y) * t,
          };
        }
      }
      return { x: h[h.length - 1].x, y: h[h.length - 1].y };
    }

    // Pink / rose color
    const COLOR = '220, 80, 140';

    function tick() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      TRAIL.forEach(({ delay, size, alpha }) => {
        const pos = getPosAt(delay);
        if (!pos) return;

        // Outer glow
        const grd = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, size * 3);
        grd.addColorStop(0, `rgba(${COLOR}, ${(alpha * 0.3).toFixed(2)})`);
        grd.addColorStop(1, `rgba(${COLOR}, 0)`);
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, size * 3, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // Solid dot
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLOR}, ${alpha})`;
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(tick);
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
}
