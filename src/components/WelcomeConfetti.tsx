import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
}

const CONFETTI_COLORS = ['#79C42B', '#FFDF00', '#1B2E2A', '#A6192E'];

export function WelcomeConfetti() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [active, setActive] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    const particleCount = Math.min(90, Math.max(45, Math.floor(width / 16)));
    const particles: Particle[] = Array.from({ length: particleCount }, (_, idx) => {
      const fromLeft = idx % 2 === 0;
      const startX = fromLeft ? width * 0.2 : width * 0.8;
      const spreadAngle = fromLeft
        ? -Math.PI / 3 + (Math.random() - 0.5) * 0.9
        : (-2 * Math.PI) / 3 + (Math.random() - 0.5) * 0.9;
      const speed = 6 + Math.random() * 9;

      return {
        x: startX + (Math.random() - 0.5) * 80,
        y: height * 0.18 + (Math.random() - 0.5) * 40,
        vx: Math.cos(spreadAngle) * speed,
        vy: Math.sin(spreadAngle) * speed - 2,
        width: 7 + Math.random() * 6,
        height: 4 + Math.random() * 5,
        color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.22,
        opacity: 1,
      };
    });

    const startTime = performance.now();
    const durationMs = 2800;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);

      const fadeProgress = elapsed > 1800 ? Math.min(1, (elapsed - 1800) / 1000) : 0;

      for (const p of particles) {
        p.vy += 0.24;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.opacity = Math.max(0, 1 - fadeProgress);

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        ctx.restore();
      }

      if (elapsed < durationMs) {
        animationId = window.requestAnimationFrame(tick);
      } else {
        setActive(false);
      }
    };

    animationId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animationId);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
