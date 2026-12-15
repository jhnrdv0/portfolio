import type { CSSProperties } from "react";
import { ICONS, type IconName } from "../icons";
import { cx } from "./ui";

/**
 * Real brand logo. Shows its brand color in light mode and turns solid white in dark mode
 * (the colors come from --c on the svg and --ic on :root, see index.css).
 * Pass `mono` to draw it in the surrounding text color instead.
 */
export function Icon({ name, className, mono }: { name: IconName; className?: string; mono?: boolean }) {
  const icon = ICONS[name];
  return (
    <svg
      viewBox={icon.vb}
      aria-hidden="true"
      className={cx("block", mono ? "fill-current" : "fill-(--ic,var(--c))", className)}
      style={{ "--c": icon.c } as CSSProperties}
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}

export function Monogram({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true" className="block">
      <rect width="26" height="26" rx="6" fill="currentColor" />
      <text x="13" y="17.6" textAnchor="middle" fontFamily="Instrument Sans, sans-serif" fontWeight={600} fontSize={12.5} fill="var(--bg)">
        JA
      </text>
    </svg>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.8} className="block size-2.75">
      <path d="M4 2l4 4-4 4" />
    </svg>
  );
}

/** Shows the mode you will switch to: a moon in light mode, a sun in dark mode. */
export function ThemeIcon({ theme }: { theme: "light" | "dark" }) {
  return theme === "dark" ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" aria-hidden="true" className="block size-4.25">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="block size-4.25">
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" />
    </svg>
  );
}
