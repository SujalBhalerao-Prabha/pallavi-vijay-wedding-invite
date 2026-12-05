import { useCallback, useEffect, useRef, useState } from 'react';
import type React from 'react';
import { createBurstEngine, type BurstEngine } from '../lib/particles';
import { prefersReducedMotion } from '../lib/utils';

interface Options {
  stageRef: React.RefObject<HTMLDivElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  burstRef: React.RefObject<HTMLCanvasElement | null>;
  label: string;
  hint: string;
  threshold?: number;
  reducedMotionOverride?: boolean;
  onReveal?: () => void;
}

interface Result {
  percent: number;
  done: boolean;
  revealNow: () => void;
  reset: () => void;
}

/**
 * Interactive mouse + touch canvas scratch-off hook ported from the previous design system,
 * styled in brushed metallic champagne gold with gold-leaf flecks and hairline borders.
 */
export function useScratchReveal({
  stageRef,
  canvasRef,
  burstRef,
  label,
  hint,
  threshold = 0.62,
  reducedMotionOverride = false,
  onReveal,
}: Options): Result {
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  const doneRef = useRef(false);
  const drawingRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const lastRef = useRef<{ x: number; y: number } | null>(null);
  const dprRef = useRef(1);
  const sizeRef = useRef({ w: 0, h: 0 });
  const burstEngineRef = useRef<BurstEngine | null>(null);
  const checkTimer = useRef<number>(0);
  const onRevealRef = useRef(onReveal);
  const textRef = useRef({ label, hint });

  onRevealRef.current = onReveal;
  textRef.current = { label, hint };

  const paintSurface = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !ctx) return;

    const { w, h } = sizeRef.current;
    if (!w || !h) return;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dprRef.current, dprRef.current);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);

    // Brushed metallic champagne-gold gradient matching the wedding palette
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#D4AC5E');
    g.addColorStop(0.28, '#F6E1AA');
    g.addColorStop(0.54, '#C59546');
    g.addColorStop(0.8, '#EBD08E');
    g.addColorStop(1, '#A87B32');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Diagonal brushed foil shimmer streaks
    ctx.strokeStyle = 'rgba(255, 250, 232, 0.16)';
    ctx.lineWidth = 1.5;
    for (let x = -h; x < w + h; x += 9) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.45, h);
      ctx.stroke();
    }

    // Gold-leaf flecks
    for (let i = 0; i < 240; i += 1) {
      const fx = Math.random() * w;
      const fy = Math.random() * h;
      const r = Math.random() * 1.5 + 0.3;
      ctx.fillStyle =
        i % 3 === 0
          ? `rgba(255, 252, 238, ${0.12 + Math.random() * 0.25})`
          : `rgba(122, 84, 24, ${0.06 + Math.random() * 0.16})`;
      ctx.beginPath();
      ctx.arc(fx, fy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ornamental hairline inner border + corner brackets
    ctx.strokeStyle = 'rgba(110, 74, 20, 0.46)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(10.5, 10.5, w - 21, h - 21);
    ctx.strokeStyle = 'rgba(255, 248, 224, 0.55)';
    ctx.strokeRect(15.5, 15.5, w - 31, h - 31);

    const { label: lbl, hint: hnt } = textRef.current;
    const fs = Math.max(24, Math.min(34, w * 0.095));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#5E3D0F';
    ctx.font = `400 ${fs}px "Great Vibes", cursive`;
    ctx.fillText(lbl, w / 2, h / 2 - 10);

    ctx.fillStyle = 'rgba(94, 61, 15, 0.85)';
    ctx.font = `italic 500 ${Math.max(13, fs * 0.45)}px "Cormorant Garamond", serif`;
    ctx.fillText(hnt, w / 2, h / 2 + 24);
  }, [canvasRef]);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const burst = burstRef.current;
    if (!canvas || !stage) return;

    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    if (sizeRef.current.w === w && sizeRef.current.h === h && canvas.width > 0) {
      return;
    }

    dprRef.current = Math.min(window.devicePixelRatio || 1, 2.5);
    sizeRef.current = { w, h };

    canvas.width = Math.round(w * dprRef.current);
    canvas.height = Math.round(h * dprRef.current);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    if (burst) {
      burst.width = canvas.width;
      burst.height = canvas.height;
      burst.style.width = `${w}px`;
      burst.style.height = `${h}px`;
    }

    if (!doneRef.current) paintSurface();
  }, [canvasRef, stageRef, burstRef, paintSurface]);

  const complete = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setDone(true);
    setPercent(1);
    if (!prefersReducedMotion()) burstEngineRef.current?.explode();
    onRevealRef.current?.();
  }, []);

  const reset = useCallback(() => {
    doneRef.current = false;
    drawingRef.current = false;
    pointerIdRef.current = null;
    lastRef.current = null;
    burstEngineRef.current?.clear();
    setDone(false);
    setPercent(0);
    resize();
  }, [resize]);

  const measure = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const s = 56;
    const off = document.createElement('canvas');
    off.width = s;
    off.height = s;
    const octx = off.getContext('2d');
    if (!octx) return 0;
    octx.drawImage(canvas, 0, 0, s, s);
    const data = octx.getImageData(0, 0, s, s).data;
    let clear = 0;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] < 45) clear += 1;
    }
    return clear / (s * s);
  }, [canvasRef]);

  const scheduleMeasure = useCallback(() => {
    window.clearTimeout(checkTimer.current);
    checkTimer.current = window.setTimeout(() => {
      const p = measure();
      setPercent(p);
      if (p >= threshold) complete();
    }, 90);
  }, [measure, threshold, complete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const burst = burstRef.current;
    if (!canvas || !burst) return;

    const reduced = reducedMotionOverride || prefersReducedMotion();
    burstEngineRef.current = createBurstEngine(burst, reduced);
    resize();

    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    const pointAt = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const carve = (a: { x: number; y: number }, b: { x: number; y: number }) => {
      if (!ctx) return;
      const { w, h } = sizeRef.current;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.fillStyle = 'rgba(0,0,0,1)';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const radius = Math.max(20, Math.min(w, h) * 0.11);
      ctx.lineWidth = radius * 2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      for (let i = 0; i < 4; i += 1) {
        const t = Math.random();
        const x = a.x + (b.x - a.x) * t + (Math.random() * 2 - 1) * radius * 1.15;
        const y = a.y + (b.y - a.y) * t + (Math.random() * 2 - 1) * radius * 1.15;
        ctx.beginPath();
        ctx.arc(x, y, Math.random() * radius * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }

      burstEngineRef.current?.sparkle(b.x * dprRef.current, b.y * dprRef.current);
    };

    const onDown = (e: PointerEvent) => {
      if (doneRef.current) return;
      if (pointerIdRef.current !== null) return;
      pointerIdRef.current = e.pointerId;
      canvas.setPointerCapture?.(e.pointerId);
      drawingRef.current = true;
      const p = pointAt(e);
      lastRef.current = p;
      carve(p, p);
      scheduleMeasure();
    };

    const onMove = (e: PointerEvent) => {
      if (!drawingRef.current || doneRef.current) return;
      if (e.pointerId !== pointerIdRef.current) return;
      const p = pointAt(e);
      if (lastRef.current) carve(lastRef.current, p);
      lastRef.current = p;
      scheduleMeasure();
    };

    const onUp = (e: PointerEvent) => {
      if (pointerIdRef.current !== null && e.pointerId !== pointerIdRef.current) return;
      drawingRef.current = false;
      pointerIdRef.current = null;
      lastRef.current = null;
      if (!doneRef.current) scheduleMeasure();
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 160);
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('resize', onResize);

    return () => {
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('resize', onResize);
      window.clearTimeout(resizeTimer);
      window.clearTimeout(checkTimer.current);
      burstEngineRef.current?.destroy();
      burstEngineRef.current = null;
    };
  }, [canvasRef, burstRef, resize, complete, scheduleMeasure, reducedMotionOverride]);

  useEffect(() => {
    if (!doneRef.current) paintSurface();
  }, [label, hint, paintSurface]);

  return { percent, done, revealNow: complete, reset };
}
