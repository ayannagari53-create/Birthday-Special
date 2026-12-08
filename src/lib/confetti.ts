interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  alpha: number;
  shape: 'rect' | 'circle' | 'star';
}

const PALETTE = [
  '#F7C9D4', // Blush Pink
  '#C9B8F0', // Lavender
  '#E8C77B', // Champagne Gold
  '#FFF9FC', // Soft White
  '#9D6FD1', // Soft Purple
];

export function triggerCelebrationConfetti(options?: {
  originX?: number;
  originY?: number;
  count?: number;
}) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  const originX = (options?.originX ?? 0.5) * window.innerWidth;
  const originY = (options?.originY ?? 0.55) * window.innerHeight;
  const count = options?.count ?? 90;

  const shapes: ConfettiParticle['shape'][] = ['rect', 'circle', 'star'];
  const particles: ConfettiParticle[] = Array.from({ length: count }, (_, i) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.35;
    const speed = 5 + Math.random() * 11;
    return {
      x: originX + (Math.random() - 0.5) * 40,
      y: originY + (Math.random() - 0.5) * 20,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - Math.random() * 2,
      size: 4 + Math.random() * 5,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.22,
      color: PALETTE[i % PALETTE.length],
      alpha: 1,
      shape: shapes[i % shapes.length],
    };
  });

  let frame = 0;
  const maxFrames = 175;

  const drawStar = (x: number, y: number, r: number) => {
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      const b = a + Math.PI / 4;
      ctx.lineTo(x + Math.cos(b) * (r * 0.4), y + Math.sin(b) * (r * 0.4));
    }
    ctx.closePath();
    ctx.fill();
  };

  const render = () => {
    frame += 1;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (const p of particles) {
      p.vy += 0.22; // gravity
      p.vx *= 0.99; // air drag
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      if (frame > maxFrames * 0.6) {
        p.alpha = Math.max(0, 1 - (frame - maxFrames * 0.6) / (maxFrames * 0.4));
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      } else if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      } else {
        drawStar(0, 0, p.size * 0.75);
      }
      ctx.restore();
    }

    if (frame < maxFrames) {
      requestAnimationFrame(render);
    } else {
      canvas.remove();
    }
  };

  requestAnimationFrame(render);
}
