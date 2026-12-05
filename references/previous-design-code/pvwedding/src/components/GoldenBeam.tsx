interface Props {
  /** Fades in once the opening lights up. */
  on: boolean;
  /** Drops to a whisper once the guest is inside the invitation. */
  dim: boolean;
}

/**
 * A single warm shaft of light down the centre of the page. Purely
 * decorative: fixed, behind everything, and never captures a pointer.
 */
export function GoldenBeam({ on, dim }: Props) {
  const cls = ["beam", on ? "on" : "", dim ? "dim" : ""].filter(Boolean).join(" ");
  return <div className={cls} aria-hidden="true" />;
}
