/**
 * Gold dust engine for the date reveal. One canvas, one rAF loop, and the
 * loop stops itself when the last particle dies so it costs nothing while
 * the page is idle.
 */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  r: number;
}

export interface BurstEngine {
  sparkle: (x: number, y: number) => void;
  explode: () => void;
  clear: () => void;
  destroy: () => void;
}

export function createBurstEngine(canvas: HTMLCanvasElement, reduced: boolean): BurstEngine {
  const ctx = canvas.getContext("2d");
  let particles: Particle[] = [];
  let raf = 0;
  let alive = true;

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
      p.vy += 0.035;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.life *= 0.965;
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = "#E0C98A";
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
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4 - 0.5,
          life: 1,
          r: Math.random() * 2 + 0.6
        });
      }
      run();
    },
    explode() {
      if (!ctx) return;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      for (let i = 0; i < 230; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 9 + 1.5;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          r: Math.random() * 2.6 + 0.7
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
    }
  };
}
