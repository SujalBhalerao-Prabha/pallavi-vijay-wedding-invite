import { useMemo } from "react";
import { prefersReducedMotion } from "@/lib/utils";

interface Props {
  count?: number;
  className?: string;
}

/** Slow-rising gold motes. Skipped entirely under reduced motion. */
export function Dust({ count = 24, className = "dust" }: Props) {
  const motes = useMemo(() => {
    if (prefersReducedMotion()) return [];
    return Array.from({ length: count }, (_, i) => {
      const size = 1 + Math.random() * 2.2;
      return {
        id: i,
        style: {
          left: `${Math.random() * 100}%`,
          top: `${100 + Math.random() * 30}%`,
          width: `${size}px`,
          height: `${size}px`,
          animationDuration: `${13 + Math.random() * 16}s`,
          animationDelay: `${-Math.random() * 26}s`,
          ["--dx" as string]: `${Math.random() * 90 - 45}px`
        } as React.CSSProperties
      };
    });
  }, [count]);

  if (!motes.length) return null;

  return (
    <div className={className} aria-hidden="true">
      {motes.map((m) => (
        <i key={m.id} className="mote" style={m.style} />
      ))}
    </div>
  );
}
