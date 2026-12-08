import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  kind: 'star' | 'orb';
  color: string;
}

const COLORS = ['#FFF9FC', '#E8C77B', '#F7C9D4', '#C9B8F0'];

export function StarfieldCanvas({ intensity = 'normal' }: { intensity?: 'normal' | 'finale' }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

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

    const baseCount = width < 768 ? 36 : 70;
    const count = intensity === 'finale' ? Math.round(baseCount * 1.3) : baseCount;

    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.08 - Math.random() * 0.22,
      radius: i % 5 === 0 ? 1.8 + Math.random() * 1.4 : 0.8 + Math.random() * 1.2,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      kind: i % 4 === 0 ? 'star' : 'orb',
      color: COLORS[i % COLORS.length],
    }));

    const drawFourPointStar = (x: number, y: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        const b = a + Math.PI / 4;
        ctx.lineTo(x + Math.cos(b) * (r * 0.35), y + Math.sin(b) * (r * 0.35));
      }
      ctx.closePath();
      ctx.fill();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.save();
        ctx.globalAlpha = p.alpha * 0.7;
        ctx.fillStyle = p.color;
        if (p.kind === 'star') {
          drawFourPointStar(p.x, p.y, p.radius * 2.1);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    };

    if (reducedMotion) {
      drawStatic();
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    let time = 0;
    const tick = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const twinkle = 0.55 + 0.45 * Math.sin(time * 2 + p.phase);
        ctx.save();
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = p.color;

        if (p.kind === 'star') {
          drawFourPointStar(p.x, p.y, p.radius * 2.2);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
