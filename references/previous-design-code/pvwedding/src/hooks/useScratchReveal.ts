import { useCallback, useEffect, useRef, useState } from "react";
import { createBurstEngine } from "@/lib/particles";
import type { BurstEngine } from "@/lib/particles";
import { prefersReducedMotion } from "@/lib/utils";

interface Options {
  stageRef: React.RefObject<HTMLDivElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  burstRef: React.RefObject<HTMLCanvasElement | null>;
  /** Text painted on the unscratched surface. */
  label: string;
  hint: string;
  /** Devanagari needs its own face and a larger size on canvas. */
  isMr: boolean;
  /** Fraction cleared before the reveal fires. */
  threshold?: number;
  onReveal?: () => void;
}

interface Result {
  percent: number;
  done: boolean;
  revealNow: () => void;
  reset: () => void;
}

export function useScratchReveal({
  stageRef,
  canvasRef,
  burstRef,
  label,
  hint,
  isMr,
  threshold = 0.72,
  onReveal
}: Options): Result {
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  const doneRef = useRef(false);
  const drawingRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const lastRef = useRef<{ x: number; y: number } | null>(null);
  const dprRef = useRef(1);
  const sizeRef = useRef({ w: 0, h: 0 });
  const burstRef2 = useRef<BurstEngine | null>(null);
  const checkTimer = useRef<number>(0);
  const onRevealRef = useRef(onReveal);
  const textRef = useRef({ label, hint, isMr });

  onRevealRef.current = onReveal;
  textRef.current = { label, hint, isMr };

  /** Paint the luxury surface: wine gradient, gold-leaf flecks, hairline frame. */
  const paintSurface = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !ctx) return;

    const { w, h } = sizeRef.current;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dprRef.current, dprRef.current);
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, w, h);

    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#1A0B11");
    g.addColorStop(0.35, "#3A1420");
    g.addColorStop(0.55, "#6B2432");
    g.addColorStop(0.8, "#2A0F19");
    g.addColorStop(1, "#120709");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 340; i += 1) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = Math.random() * 1.7;
      const red = 200 + Math.floor(Math.random() * 55);
      const green = 165 + Math.floor(Math.random() * 50);
      ctx.fillStyle = `rgba(${red},${green},110,${0.05 + Math.random() * 0.22})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "rgba(224,201,138,.45)";
    ctx.lineWidth = 1;
    ctx.strokeRect(10.5, 10.5, w - 21, h - 21);
    ctx.strokeStyle = "rgba(224,201,138,.22)";
    ctx.strokeRect(17.5, 17.5, w - 35, h - 35);

    const { label: lbl, hint: hnt, isMr: mr } = textRef.current;
    const fs = Math.max(10, Math.min(15, w * 0.026));
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(243,231,207,.88)";
    ctx.font = mr
      ? `400 ${fs * 1.25}px "Tiro Devanagari Marathi", serif`
      : `300 ${fs}px Jost, sans-serif`;
    ctx.fillText(mr ? lbl : lbl.split("").join(" "), w / 2, h / 2);

    ctx.fillStyle = "rgba(198,161,91,.7)";
    ctx.font = mr
      ? `400 ${fs}px "Tiro Devanagari Marathi", serif`
      : `300 ${fs * 0.72}px Jost, sans-serif`;
    ctx.fillText(hnt, w / 2, h / 2 + fs * 2.3);
  }, [canvasRef]);

  /** Match canvas backing store to CSS size and device pixel ratio. */
  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const burst = burstRef.current;
    if (!canvas || !stage) return;

    const rect = stage.getBoundingClientRect();
    dprRef.current = Math.min(window.devicePixelRatio || 1, 2.5);
    sizeRef.current = { w: rect.width, h: rect.height };

    canvas.width = Math.round(rect.width * dprRef.current);
    canvas.height = Math.round(rect.height * dprRef.current);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    if (burst) {
      burst.width = canvas.width;
      burst.height = canvas.height;
      burst.style.width = `${rect.width}px`;
      burst.style.height = `${rect.height}px`;
    }

    if (!doneRef.current) paintSurface();
  }, [canvasRef, stageRef, burstRef, paintSurface]);

  const complete = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setDone(true);
    setPercent(1);
    if (!prefersReducedMotion()) burstRef2.current?.explode();
    onRevealRef.current?.();
  }, []);

  const reset = useCallback(() => {
    doneRef.current = false;
    drawingRef.current = false;
    pointerIdRef.current = null;
    lastRef.current = null;
    burstRef2.current?.clear();
    setDone(false);
    setPercent(0);
    resize();
  }, [resize]);

  /** Sample the alpha channel at low resolution — cheap and accurate enough. */
  const measure = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const s = 60;
    const off = document.createElement("canvas");
    off.width = s;
    off.height = s;
    const octx = off.getContext("2d");
    if (!octx) return 0;
    octx.drawImage(canvas, 0, 0, s, s);
    const data = octx.getImageData(0, 0, s, s).data;
    let clear = 0;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] < 40) clear += 1;
    }
    return clear / (s * s);
  }, [canvasRef]);

  const scheduleMeasure = useCallback(() => {
    window.clearTimeout(checkTimer.current);
    checkTimer.current = window.setTimeout(() => {
      const p = measure();
      setPercent(p);
      if (p >= threshold) complete();
    }, 110);
  }, [measure, threshold, complete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const burst = burstRef.current;
    if (!canvas || !burst) return;

    const reduced = prefersReducedMotion();
    burstRef2.current = createBurstEngine(burst, reduced);
    resize();

    if (reduced) {
      // No scratching required when motion is reduced — show the date.
      complete();
      return () => {
        burstRef2.current?.destroy();
        burstRef2.current = null;
      };
    }

    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    const pointAt = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const carve = (a: { x: number; y: number }, b: { x: number; y: number }) => {
      if (!ctx) return;
      const { w, h } = sizeRef.current;
      ctx.globalCompositeOperation = "destination-out";
      // Fully opaque or destination-out only removes part of the alpha.
      ctx.strokeStyle = "rgba(0,0,0,1)";
      ctx.fillStyle = "rgba(0,0,0,1)";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const radius = Math.max(18, Math.min(w, h) * 0.055);
      ctx.lineWidth = radius * 2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // speckled edge so the tear looks like foil, not a clean eraser
      for (let i = 0; i < 5; i += 1) {
        const t = Math.random();
        const x = a.x + (b.x - a.x) * t + (Math.random() * 2 - 1) * radius * 1.25;
        const y = a.y + (b.y - a.y) * t + (Math.random() * 2 - 1) * radius * 1.25;
        ctx.beginPath();
        ctx.arc(x, y, Math.random() * radius * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }

      burstRef2.current?.sparkle(b.x * dprRef.current, b.y * dprRef.current);
    };

    const onDown = (e: PointerEvent) => {
      if (doneRef.current) return;
      if (pointerIdRef.current !== null) return; // ignore a second finger
      pointerIdRef.current = e.pointerId;
      canvas.setPointerCapture?.(e.pointerId);
      drawingRef.current = true;
      const p = pointAt(e);
      lastRef.current = p;
      carve(p, p);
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
    const onOrientation = () => window.setTimeout(resize, 320);

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onOrientation);

    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onOrientation);
      window.clearTimeout(resizeTimer);
      window.clearTimeout(checkTimer.current);
      burstRef2.current?.destroy();
      burstRef2.current = null;
    };
  }, [canvasRef, burstRef, resize, complete, scheduleMeasure]);

  // Repaint the instruction when the language changes mid-visit.
  useEffect(() => {
    if (!doneRef.current) paintSurface();
  }, [label, hint, isMr, paintSurface]);

  return { percent, done, revealNow: complete, reset };
}
