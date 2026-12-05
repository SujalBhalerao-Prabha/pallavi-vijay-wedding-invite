/**
 * Gold dust & celebration burst engine adapted from the previous design system.
 * Single canvas, single rAF loop that automatically halts once all particles expire.
 */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  r: number;
  color: string;
}

export interface BurstEngine {
  sparkle: (x: number, y: number) => void;
  explode: (originX?: number, originY?: number, count?: number) => void;
  clear: () => void;
  destroy: () => void;
}

const GOLD_PALETTE = ['#FFF4CC', '#E8C77D', '#C99B4D', '#F6DFAB', '#FCE6DE'];

export function createBurstEngine(
  canvas: HTMLCanvasElement,
  reduced: boolean,
): BurstEngine {
  const ctx = canvas.getContext('2d');
  let particles: Particle[] = [];
  let raf = 0;
  let alive = true;

  const pickColor = () =>
    GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)];

  const step = () => {
    if (!ctx || !alive) {
      raf = 0;
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.life > 0.02);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.032;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.life *= 0.962;
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    raf = particles.length ? requestAnimationFrame(step) : 0;
    if (!particles.length) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const run = () => {
    if (!raf && alive) raf = requestAnimationFrame(step);
  };

  return {
    sparkle(x, y) {
      if (reduced || !ctx) return;
      for (let i = 0; i < 3; i += 1) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 1.6,
          vy: (Math.random() - 0.5) * 1.6 - 0.5,
          life: 1,
          r: Math.random() * 2.1 + 0.7,
          color: pickColor(),
        });
      }
      run();
    },
    explode(originX, originY, count = 180) {
      if (reduced || !ctx) return;
      const cx = originX ?? canvas.width / 2;
      const cy = originY ?? canvas.height / 2;
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 8.5 + 1.4;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          r: Math.random() * 2.6 + 0.8,
          color: pickColor(),
        });
      }
      run();
    },
    clear() {
      particles = [];
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    },
    destroy() {
      alive = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      particles = [];
    },
  };
}
