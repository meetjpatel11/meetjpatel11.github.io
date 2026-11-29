import React, { useEffect, useRef } from 'react';

/**
 * Ambient game-dev wireframe & controller glyph canvas backdrop.
 * Renders slow-drifting Unity-inspired wireframe cubes, triangles, D-pads,
 * and play icons behind the portfolio layout.
 */
export default function PuzzleCanvas({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const darkColors = ['#3A3F5E', '#2CEAA3', '#FF4F5E', '#FFCA3A'];
    const lightColors = ['#BFB6AA', '#10A370', '#FF4F5E', '#D99B00'];
    const palette = theme === 'light' ? lightColors : darkColors;

    const glyphTypes = ['cube', 'dpad', 'triangle', 'diamond', 'ring'];

    const items = Array.from({ length: 20 }, (_, i) => ({
      x: Math.random() * (width || 1200),
      y: Math.random() * (height || 800),
      vx: (Math.random() - 0.5) * 0.2,
      vy: -0.14 - Math.random() * 0.2,
      size: 16 + Math.random() * 18,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.003,
      type: glyphTypes[i % glyphTypes.length],
      color: palette[i % palette.length],
      alpha:
        i % 4 === 0
          ? theme === 'light'
            ? 0.2
            : 0.14
          : theme === 'light'
            ? 0.28
            : 0.18,
    }));

    const drawGlyph = (item) => {
      const s = item.size;
      ctx.strokeStyle = item.color;
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      switch (item.type) {
        case 'cube': {
          // Isometric wireframe cube
          const h = s * 0.55;
          const w = s * 0.9;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.lineTo(w, -h);
          ctx.lineTo(w, h);
          ctx.lineTo(0, s);
          ctx.lineTo(-w, h);
          ctx.lineTo(-w, -h);
          ctx.closePath();
          ctx.moveTo(-w, -h);
          ctx.lineTo(0, 0);
          ctx.lineTo(w, -h);
          ctx.moveTo(0, 0);
          ctx.lineTo(0, s);
          ctx.stroke();
          break;
        }
        case 'dpad': {
          const a = s * 0.35;
          const b = s * 0.95;
          ctx.beginPath();
          ctx.moveTo(-a, -b);
          ctx.lineTo(a, -b);
          ctx.lineTo(a, -a);
          ctx.lineTo(b, -a);
          ctx.lineTo(b, a);
          ctx.lineTo(a, a);
          ctx.lineTo(a, b);
          ctx.lineTo(-a, b);
          ctx.lineTo(-a, a);
          ctx.lineTo(-b, a);
          ctx.lineTo(-b, -a);
          ctx.lineTo(-a, -a);
          ctx.closePath();
          ctx.stroke();
          break;
        }
        case 'triangle': {
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.88, s * 0.65);
          ctx.lineTo(-s * 0.88, s * 0.65);
          ctx.closePath();
          ctx.stroke();
          break;
        }
        case 'diamond': {
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.78, 0);
          ctx.lineTo(0, s);
          ctx.lineTo(-s * 0.78, 0);
          ctx.closePath();
          ctx.stroke();
          break;
        }
        default: {
          ctx.beginPath();
          ctx.arc(0, 0, s * 0.75, 0, Math.PI * 2);
          ctx.stroke();
          break;
        }
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const item of items) {
        if (!prefersReducedMotion) {
          item.x += item.vx;
          item.y += item.vy;
          item.rot += item.vRot;

          if (item.y < -80) item.y = height + 80;
          if (item.x < -80) item.x = width + 80;
          if (item.x > width + 80) item.x = -80;
        }

        ctx.save();
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rot);
        ctx.globalAlpha = item.alpha;
        drawGlyph(item);
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
