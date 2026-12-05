import React, { useEffect, useRef } from 'react';
import type { EnvelopePhase } from '../sections/CoverEnvelopeSection';
import { prefersReducedMotion } from '../lib/utils';

interface EnvelopeAtmosphereCanvasProps {
  phase: EnvelopePhase;
  reducedMotion: boolean;
}

interface RosePetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  flutterPhase: number;
  flutterSpeed: number;
  swayAmp: number;
  paletteIndex: number;
  layer: 'back' | 'front';
  alpha: number;
}

interface GoldSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  twinkleOffset: number;
  color: string;
  ambient: boolean;
}

const PETAL_PALETTES = [
  ['#a71c2b', '#660914'], // Deep royal rose
  ['#cf4254', '#861523'], // Velvet crimson
  ['#e57a84', '#a93445'], // Soft rose
  ['#f6c7be', '#cf8984'], // Blush cream petal
];

const GOLD_COLORS = ['#fff9df', '#f7da8c', '#e2b154', '#ffe9a8', '#fff2cc'];

function drawRosePetal(
  ctx: CanvasRenderingContext2D,
  petal: RosePetal,
  time: number,
) {
  const flutter = 0.45 + 0.55 * Math.abs(Math.sin(time * petal.flutterSpeed + petal.flutterPhase));
  const [cLight, cDark] = PETAL_PALETTES[petal.paletteIndex];

  ctx.save();
  ctx.translate(petal.x, petal.y);
  ctx.rotate(petal.angle);
  ctx.scale(1, flutter);
  ctx.globalAlpha = petal.alpha;

  if (petal.layer === 'front') {
    ctx.shadowColor = 'rgba(255, 200, 140, 0.25)';
    ctx.shadowBlur = 8;
  }

  const s = petal.size;
  const grad = ctx.createRadialGradient(-s * 0.2, -s * 0.25, s * 0.1, 0, 0, s * 1.15);
  grad.addColorStop(0, cLight);
  grad.addColorStop(1, cDark);

  ctx.fillStyle = grad;
  ctx.beginPath();
  // Organic cupped rose petal silhouette with delicate top cleft
  ctx.moveTo(0, s * 0.85);
  ctx.bezierCurveTo(-s * 0.95, s * 0.45, -s * 1.05, -s * 0.55, -s * 0.24, -s * 0.86);
  ctx.quadraticCurveTo(0, -s * 0.68, s * 0.26, -s * 0.86);
  ctx.bezierCurveTo(s * 1.05, -s * 0.52, s * 0.92, s * 0.48, 0, s * 0.85);
  ctx.closePath();
  ctx.fill();

  // Subtle rim highlight
  ctx.strokeStyle = 'rgba(255, 232, 210, 0.22)';
  ctx.lineWidth = 0.7;
  ctx.stroke();

  ctx.restore();
}

/**
 * High-DPI canvas driving organic tumbling rose petals, ambient gold sparkles,
 * wax-seal ignition embers, and Scene 5's card-to-gold-particles dissolve & camera-sweep petals.
 */
export const EnvelopeAtmosphereCanvas: React.FC<EnvelopeAtmosphereCanvasProps> = ({
  phase,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<EnvelopePhase>(phase);
  const prevPhaseRef = useRef<EnvelopePhase>(phase);

  const petalsRef = useRef<RosePetal[]>([]);
  const sparksRef = useRef<GoldSpark[]>([]);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (reducedMotion || prefersReducedMotion()) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let alive = true;

    const createPetal = (
      layer: 'back' | 'front',
      spawnTop = false,
      sweepCamera = false,
    ): RosePetal => {
      const isFront = layer === 'front';
      if (sweepCamera) {
        return {
          x: -40 - Math.random() * width * 0.25,
          y: height * (0.15 + Math.random() * 0.75),
          vx: 3.4 + Math.random() * 4.2,
          vy: -0.9 + Math.random() * 2.1,
          size: 13 + Math.random() * 14,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.045,
          flutterPhase: Math.random() * Math.PI * 2,
          flutterSpeed: 0.03 + Math.random() * 0.03,
          swayAmp: 0.4 + Math.random() * 0.7,
          paletteIndex: Math.floor(Math.random() * PETAL_PALETTES.length),
          layer: 'front',
          alpha: 0.78 + Math.random() * 0.2,
        };
      }

      return {
        x: Math.random() * width,
        y: spawnTop ? -24 - Math.random() * 80 : Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: isFront ? 1.15 + Math.random() * 0.9 : 0.45 + Math.random() * 0.55,
        size: isFront ? 10 + Math.random() * 8 : 5.5 + Math.random() * 5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.024,
        flutterPhase: Math.random() * Math.PI * 2,
        flutterSpeed: 0.018 + Math.random() * 0.025,
        swayAmp: 0.35 + Math.random() * 0.6,
        paletteIndex: Math.floor(Math.random() * PETAL_PALETTES.length),
        layer,
        alpha: isFront ? 0.82 : 0.55 + Math.random() * 0.22,
      };
    };

    const createAmbientSpark = (randomY = false): GoldSpark => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -(0.3 + Math.random() * 0.65),
      r: 0.9 + Math.random() * 2.1,
      life: 1,
      maxLife: 1,
      twinkleOffset: Math.random() * Math.PI * 2,
      color: GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)],
      ambient: true,
    });

    const spawnBurst = (cx: number, cy: number, count: number, spread = 5.5) => {
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.8 + Math.random() * spread;
        sparksRef.current.push({
          x: cx + (Math.random() - 0.5) * 26,
          y: cy + (Math.random() - 0.5) * 26,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          r: 1 + Math.random() * 2.5,
          life: 1,
          maxLife: 0.9 + Math.random() * 0.6,
          twinkleOffset: Math.random() * Math.PI * 2,
          color: GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)],
          ambient: false,
        });
      }
    };

    const spawnCardDissolve = () => {
      const cardW = Math.min(340, width * 0.72);
      const cardH = Math.min(260, height * 0.42);
      const cx = width * 0.5;
      const cy = height * 0.46;

      for (let i = 0; i < 240; i += 1) {
        const px = cx + (Math.random() - 0.5) * cardW;
        const py = cy + (Math.random() - 0.5) * cardH;
        const dx = px - cx;
        const dy = py - cy;
        const dist = Math.max(1, Math.hypot(dx, dy));
        const swirl = 1.6 + Math.random() * 3.8;
        sparksRef.current.push({
          x: px,
          y: py,
          vx: (dx / dist) * swirl * 0.85 + (Math.random() - 0.5) * 1.4,
          vy: (dy / dist) * swirl * 0.45 - (1.1 + Math.random() * 2.4),
          r: 1.1 + Math.random() * 2.8,
          life: 1.2 + Math.random() * 0.7,
          maxLife: 1.9,
          twinkleOffset: Math.random() * Math.PI * 2,
          color: GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)],
          ambient: false,
        });
      }

      // Add sweeping foreground camera petals for Scene 5
      for (let i = 0; i < 18; i += 1) {
        petalsRef.current.push(createPetal('front', false, true));
      }
    };

    const syncSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();

    // Seed ambient background & foreground petals + floating gold dust
    petalsRef.current = [
      ...Array.from({ length: 14 }, () => createPetal('back', false, false)),
      ...Array.from({ length: 5 }, () => createPetal('front', false, false)),
    ];
    sparksRef.current = Array.from({ length: 34 }, () => createAmbientSpark(true));

    let tick = 0;
    const step = () => {
      if (!alive) return;
      tick += 1;

      // Trigger phase-specific particle choreography
      const currentPhase = phaseRef.current;
      if (currentPhase !== prevPhaseRef.current) {
        if (currentPhase === 'igniting') {
          spawnBurst(width * 0.5, height * 0.5, 28, 3.2);
        } else if (currentPhase === 'releasing') {
          spawnBurst(width * 0.5, height * 0.5, 64, 6.4);
        } else if (currentPhase === 'emerging') {
          spawnBurst(width * 0.5, height * 0.44, 42, 4.2);
        } else if (currentPhase === 'sunburst') {
          spawnCardDissolve();
        } else if (currentPhase === 'sealed') {
          petalsRef.current = [
            ...Array.from({ length: 14 }, () => createPetal('back', false, false)),
            ...Array.from({ length: 5 }, () => createPetal('front', false, false)),
          ];
          sparksRef.current = Array.from({ length: 34 }, () => createAmbientSpark(true));
        }
        prevPhaseRef.current = currentPhase;
      }

      ctx.clearRect(0, 0, width, height);

      // Update & draw background petals first
      for (let i = petalsRef.current.length - 1; i >= 0; i -= 1) {
        const p = petalsRef.current[i];
        p.x += p.vx + Math.sin(tick * 0.018 + p.flutterPhase) * p.swayAmp;
        p.y += p.vy;
        p.angle += p.spin;

        const outOfBounds = p.y > height + 36 || p.x > width + 80 || p.x < -90;
        if (outOfBounds) {
          // Keep steady ambient count (~19), discard extra camera-sweep petals
          if (petalsRef.current.length > 20) {
            petalsRef.current.splice(i, 1);
            continue;
          }
          const replacement = createPetal(p.layer, true, false);
          petalsRef.current[i] = replacement;
        } else if (p.layer === 'back') {
          drawRosePetal(ctx, p, tick);
        }
      }

      // Update & draw golden sparks / dust
      for (let i = sparksRef.current.length - 1; i >= 0; i -= 1) {
        const s = sparksRef.current[i];
        s.x += s.vx + Math.sin(tick * 0.02 + s.twinkleOffset) * 0.18;
        s.y += s.vy;

        if (s.ambient) {
          if (s.y < -16 || s.x < -16 || s.x > width + 16) {
            sparksRef.current[i] = createAmbientSpark(false);
            continue;
          }
        } else {
          s.vx *= 0.986;
          s.vy *= 0.988;
          s.life -= 0.014;
          if (s.life <= 0.02) {
            sparksRef.current.splice(i, 1);
            continue;
          }
        }

        const twinkle = 0.55 + 0.45 * Math.sin(tick * 0.07 + s.twinkleOffset);
        const alpha = s.ambient
          ? twinkle * 0.72
          : Math.min(1, s.life / s.maxLife) * twinkle;

        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3.4);
        glow.addColorStop(0, '#ffffff');
        glow.addColorStop(0.35, s.color);
        glow.addColorStop(1, 'rgba(235, 185, 85, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw foreground petals over sparks for natural depth of field
      for (const p of petalsRef.current) {
        if (p.layer === 'front') {
          drawRosePetal(ctx, p, tick);
        }
      }

      raf = requestAnimationFrame(step);
    };

    window.addEventListener('resize', syncSize);
    raf = requestAnimationFrame(step);

    return () => {
      alive = false;
      window.removeEventListener('resize', syncSize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="cover-atmosphere-canvas"
      aria-hidden="true"
    />
  );
};
