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
  paletteIndex: number;
  ambient: boolean;
}

const PETAL_PALETTES = [
  ['#a71c2b', '#660914'],
  ['#cf4254', '#861523'],
  ['#e57a84', '#a93445'],
  ['#f6c7be', '#cf8984'],
];

const GOLD_COLORS = ['#fff9df', '#f7da8c', '#e2b154', '#ffe9a8', '#fff2cc'];

const PETAL_SPRITE_SIZE = 44;
const SPARK_SPRITE_SIZE = 32;

function buildPetalSprites(): HTMLCanvasElement[] {
  return PETAL_PALETTES.map(([cLight, cDark]) => {
    const off = document.createElement('canvas');
    off.width = PETAL_SPRITE_SIZE;
    off.height = PETAL_SPRITE_SIZE;
    const octx = off.getContext('2d');
    if (!octx) return off;

    const half = PETAL_SPRITE_SIZE / 2;
    const s = half * 0.72;
    octx.translate(half, half);

    const grad = octx.createRadialGradient(-s * 0.2, -s * 0.25, s * 0.1, 0, 0, s * 1.15);
    grad.addColorStop(0, cLight);
    grad.addColorStop(1, cDark);

    octx.fillStyle = grad;
    octx.beginPath();
    octx.moveTo(0, s * 0.85);
    octx.bezierCurveTo(-s * 0.95, s * 0.45, -s * 1.05, -s * 0.55, -s * 0.24, -s * 0.86);
    octx.quadraticCurveTo(0, -s * 0.68, s * 0.26, -s * 0.86);
    octx.bezierCurveTo(s * 1.05, -s * 0.52, s * 0.92, s * 0.48, 0, s * 0.85);
    octx.closePath();
    octx.fill();

    octx.strokeStyle = 'rgba(255, 232, 210, 0.24)';
    octx.lineWidth = 0.85;
    octx.stroke();

    return off;
  });
}

function buildSparkSprites(): HTMLCanvasElement[] {
  return GOLD_COLORS.map((color) => {
    const off = document.createElement('canvas');
    off.width = SPARK_SPRITE_SIZE;
    off.height = SPARK_SPRITE_SIZE;
    const octx = off.getContext('2d');
    if (!octx) return off;

    const half = SPARK_SPRITE_SIZE / 2;
    const glow = octx.createRadialGradient(half, half, 0, half, half, half);
    glow.addColorStop(0, '#ffffff');
    glow.addColorStop(0.32, color);
    glow.addColorStop(1, 'rgba(235, 185, 85, 0)');
    octx.fillStyle = glow;
    octx.beginPath();
    octx.arc(half, half, half, 0, Math.PI * 2);
    octx.fill();
    return off;
  });
}

/**
 * Performance-engineered atmospheric canvas:
 * - Pre-renders petal and gold spark gradients once to offscreen sprite canvases
 *   (zero per-frame gradient or shadowBlur allocations).
 * - Pauses automatically when scrolled out of viewport or when browser tab is hidden.
 * - Caps DPR (1 on mobile, 1.5 on desktop), particle counts, and FPS (~30fps mobile)
 *   while scaling up temporarily during active bursts for smooth 3D fidelity.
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

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const petalSprites = buildPetalSprites();
    const sparkSprites = buildSparkSprites();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isMobile = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    let raf = 0;
    let alive = true;
    let inViewport = true;
    let pageVisible = !document.hidden;
    let lastDrawTime = 0;

    const getCounts = () =>
      isMobile
        ? { backPetals: 8, frontPetals: 3, ambientSparks: 14, dissolveSparks: 105, sweepPetals: 10 }
        : { backPetals: 14, frontPetals: 5, ambientSparks: 30, dissolveSparks: 200, sweepPetals: 16 };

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
          size: 13 + Math.random() * 13,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.045,
          flutterPhase: Math.random() * Math.PI * 2,
          flutterSpeed: 0.03 + Math.random() * 0.03,
          swayAmp: 0.4 + Math.random() * 0.7,
          paletteIndex: Math.floor(Math.random() * PETAL_PALETTES.length),
          layer: 'front',
          alpha: 0.8 + Math.random() * 0.18,
        };
      }

      return {
        x: Math.random() * width,
        y: spawnTop ? -24 - Math.random() * 80 : Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: isFront ? 1.15 + Math.random() * 0.85 : 0.45 + Math.random() * 0.5,
        size: isFront ? 10 + Math.random() * 7 : 5.5 + Math.random() * 4.5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.024,
        flutterPhase: Math.random() * Math.PI * 2,
        flutterSpeed: 0.018 + Math.random() * 0.025,
        swayAmp: 0.35 + Math.random() * 0.6,
        paletteIndex: Math.floor(Math.random() * PETAL_PALETTES.length),
        layer,
        alpha: isFront ? 0.82 : 0.56 + Math.random() * 0.2,
      };
    };

    const createAmbientSpark = (randomY = false): GoldSpark => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -(0.32 + Math.random() * 0.65),
      r: 0.9 + Math.random() * 2,
      life: 1,
      maxLife: 1,
      twinkleOffset: Math.random() * Math.PI * 2,
      paletteIndex: Math.floor(Math.random() * GOLD_COLORS.length),
      ambient: true,
    });

    const seedScene = () => {
      const counts = getCounts();
      petalsRef.current = [
        ...Array.from({ length: counts.backPetals }, () => createPetal('back', false, false)),
        ...Array.from({ length: counts.frontPetals }, () => createPetal('front', false, false)),
      ];
      sparksRef.current = Array.from({ length: counts.ambientSparks }, () =>
        createAmbientSpark(true),
      );
    };

    const spawnBurst = (cx: number, cy: number, count: number, spread = 5.5) => {
      const scaledCount = isMobile ? Math.round(count * 0.55) : count;
      for (let i = 0; i < scaledCount; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.8 + Math.random() * spread;
        sparksRef.current.push({
          x: cx + (Math.random() - 0.5) * 26,
          y: cy + (Math.random() - 0.5) * 26,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          r: 1 + Math.random() * 2.4,
          life: 1,
          maxLife: 0.9 + Math.random() * 0.6,
          twinkleOffset: Math.random() * Math.PI * 2,
          paletteIndex: Math.floor(Math.random() * GOLD_COLORS.length),
          ambient: false,
        });
      }
    };

    const spawnCardDissolve = () => {
      const counts = getCounts();
      const cardW = Math.min(340, width * 0.72);
      const cardH = Math.min(260, height * 0.42);
      const cx = width * 0.5;
      const cy = height * 0.46;

      for (let i = 0; i < counts.dissolveSparks; i += 1) {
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
          r: 1.1 + Math.random() * 2.6,
          life: 1.2 + Math.random() * 0.7,
          maxLife: 1.9,
          twinkleOffset: Math.random() * Math.PI * 2,
          paletteIndex: Math.floor(Math.random() * GOLD_COLORS.length),
          ambient: false,
        });
      }

      for (let i = 0; i < counts.sweepPetals; i += 1) {
        petalsRef.current.push(createPetal('front', false, true));
      }
    };

    const syncSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      isMobile = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
      dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawPetalSprite = (petal: RosePetal, time: number) => {
      const flutter =
        0.45 + 0.55 * Math.abs(Math.sin(time * petal.flutterSpeed + petal.flutterPhase));
      const sprite = petalSprites[petal.paletteIndex];
      const drawW = petal.size * 2.4;
      const drawH = petal.size * 2.4 * flutter;

      ctx.save();
      ctx.translate(petal.x, petal.y);
      ctx.rotate(petal.angle);
      ctx.globalAlpha = petal.alpha;
      ctx.drawImage(sprite, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();
    };

    let startDelayId = 0;
    let initRafId = 0;

    initRafId = requestAnimationFrame(() => {
      if (!alive) return;
      syncSize();
      seedScene();
    });

    let tick = 0;
    const maxTotalPetals = () => {
      const c = getCounts();
      return c.backPetals + c.frontPetals + 2;
    };

    const scheduleNextFrame = () => {
      if (!alive || !inViewport || !pageVisible) {
        raf = 0;
        return;
      }
      if (!raf) raf = requestAnimationFrame(step);
    };

    const step = (now: number) => {
      raf = 0;
      if (!alive || !inViewport || !pageVisible) return;

      const currentPhase = phaseRef.current;
      const isActiveSequence =
        currentPhase === 'igniting' ||
        currentPhase === 'releasing' ||
        currentPhase === 'unfolding' ||
        currentPhase === 'emerging' ||
        currentPhase === 'sunburst';

      // Cap frame rate on mobile (30fps ambient, 42fps active opening sequence)
      const frameInterval = isMobile ? (isActiveSequence ? 24 : 33) : 16;
      const elapsed = now - lastDrawTime;
      if (lastDrawTime && elapsed < frameInterval) {
        scheduleNextFrame();
        return;
      }
      const stepFactor = lastDrawTime ? Math.min(2.2, elapsed / 16.67) : 1;
      lastDrawTime = now;
      tick += stepFactor;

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
          seedScene();
        }
        prevPhaseRef.current = currentPhase;
      }

      ctx.clearRect(0, 0, width, height);

      const maxPetals = maxTotalPetals();
      for (let i = petalsRef.current.length - 1; i >= 0; i -= 1) {
        const p = petalsRef.current[i];
        p.x += (p.vx + Math.sin(tick * 0.018 + p.flutterPhase) * p.swayAmp) * stepFactor;
        p.y += p.vy * stepFactor;
        p.angle += p.spin * stepFactor;

        const outOfBounds = p.y > height + 36 || p.x > width + 80 || p.x < -90;
        if (outOfBounds) {
          if (petalsRef.current.length > maxPetals) {
            petalsRef.current.splice(i, 1);
            continue;
          }
          petalsRef.current[i] = createPetal(p.layer, true, false);
        } else if (p.layer === 'back') {
          drawPetalSprite(p, tick);
        }
      }

      for (let i = sparksRef.current.length - 1; i >= 0; i -= 1) {
        const s = sparksRef.current[i];
        s.x += (s.vx + Math.sin(tick * 0.02 + s.twinkleOffset) * 0.18) * stepFactor;
        s.y += s.vy * stepFactor;

        if (s.ambient) {
          if (s.y < -16 || s.x < -16 || s.x > width + 16) {
            sparksRef.current[i] = createAmbientSpark(false);
            continue;
          }
        } else {
          const damp = Math.pow(0.986, stepFactor);
          s.vx *= damp;
          s.vy *= damp;
          s.life -= 0.014 * stepFactor;
          if (s.life <= 0.02) {
            sparksRef.current.splice(i, 1);
            continue;
          }
        }

        const twinkle = 0.55 + 0.45 * Math.sin(tick * 0.07 + s.twinkleOffset);
        const alpha = s.ambient
          ? twinkle * 0.72
          : Math.min(1, s.life / s.maxLife) * twinkle;

        const radius = s.r * 3.4;
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.drawImage(
          sparkSprites[s.paletteIndex],
          s.x - radius,
          s.y - radius,
          radius * 2,
          radius * 2,
        );
      }

      for (const p of petalsRef.current) {
        if (p.layer === 'front') {
          drawPetalSprite(p, tick);
        }
      }
      ctx.globalAlpha = 1;

      scheduleNextFrame();
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inViewport = entry.isIntersecting;
        if (inViewport && pageVisible) {
          lastDrawTime = 0;
          scheduleNextFrame();
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    const onVisibilityChange = () => {
      pageVisible = !document.hidden;
      if (inViewport && pageVisible) {
        lastDrawTime = 0;
        scheduleNextFrame();
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(syncSize, 150);
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('resize', onResize, { passive: true });

    // Defer ambient particle loop slightly past initial hydration/layout
    startDelayId = window.setTimeout(() => {
      scheduleNextFrame();
    }, 900);

    return () => {
      alive = false;
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
      if (initRafId) cancelAnimationFrame(initRafId);
      window.clearTimeout(startDelayId);
      window.clearTimeout(resizeTimer);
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
