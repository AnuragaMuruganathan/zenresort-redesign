import Link from "next/link";
import type { ReactNode } from "react";
import { RING_PATH } from "@/lib/ring-path";

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "light" | "line-light";
};

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Pill button. External links open in a new tab; mailto/tel/wa stay as plain anchors. */
export function Btn({ href, children, variant = "solid" }: BtnProps) {
  const cls = `btn${variant === "solid" ? "" : ` btn--${variant}`}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="btn-dot">
        <Arrow />
      </span>
    </>
  );
  if (/^https?:/.test(href)) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  if (/^(mailto|tel):/.test(href)) {
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** The Zen logo mark (concentric rings), used as faint static line art in empty space. */
export function Rings({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <span className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 19.2 19.2" className={`rings ${className}`} style={style} focusable="false">
        <path d={RING_PATH} fill="currentColor" />
      </svg>
    </span>
  );
}

export function Logo({ light = false, className = "logo" }: { light?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- original vector logo file
    <img
      src={light ? "/brand/logo-cream.svg" : "/brand/logo-green.svg"}
      alt="Zen Resort Bali"
      width={133}
      height={40}
      className={className}
    />
  );
}
