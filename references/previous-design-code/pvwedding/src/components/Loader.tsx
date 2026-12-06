import { useEffect, useRef, useState } from "react";
import { WEDDING } from "@/data/wedding";

interface Props {
  /** Fires once the bar reaches 100%. */
  onDone: () => void;
}

/**
 * Tracks real asset loading where the browser reports it, and never holds
 * the guest longer than four seconds regardless.
 */
export function Loader({ onDone }: Props) {
  const [pct, setPct] = useState(0);
  const [hidden, setHidden] = useState(false);
  const finished = useRef(false);

  useEffect(() => {
    let ready = document.readyState === "complete";
    const onLoad = () => {
      ready = true;
    };
    window.addEventListener("load", onLoad);

    const hardStop = window.setTimeout(() => {
      ready = true;
    }, 4000);

    const tick = window.setInterval(() => {
      setPct((p) => {
        if (ready) return 100;
        return Math.min(p + Math.random() * 11, 96);
      });
    }, 140);

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(hardStop);
      window.clearInterval(tick);
    };
  }, []);

  useEffect(() => {
    if (pct < 100 || finished.current) return;
    finished.current = true;
    const id = window.setTimeout(() => {
      setHidden(true);
      onDone();
    }, 420);
    return () => window.clearTimeout(id);
  }, [pct, onDone]);

  return (
    <div className={`loader${hidden ? " done" : ""}`} role="status" aria-live="polite">
      <div className="lnames">
        {WEDDING.bride.firstEn.toUpperCase()}
        <em className="lamp">&amp;</em>
        {WEDDING.groom.firstEn.toUpperCase()}
      </div>
      <div className="bar">
        <i style={{ width: `${pct}%` }} />
      </div>
      <div className="pct">{Math.round(pct)}%</div>
    </div>
  );
}
