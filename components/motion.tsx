"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EASE = [0.22, 1, 0.36, 1] as const;

const RM = "(prefers-reduced-motion: reduce)";
/** Reduced-motion preference; false on the server so hydration always matches. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(RM);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(RM).matches,
    () => false
  );
}

/**
 * Ripple reveal: the image opens as an expanding circle (the logo's ring), once, when it enters.
 * The box keeps its size from the start (no layout shift); only clip-path + inner scale animate.
 */
export function Ripple({
  children,
  className = "",
  origin = "50% 50%",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  origin?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const inner = el.firstElementChild;
      gsap.set(el, { clipPath: `circle(0% at ${origin})` });
      if (inner) gsap.set(inner, { scale: 1.14 });
      const tl = gsap.timeline({
        paused: true,
        delay,
        defaults: { duration: 1.5, ease: "power3.inOut" },
      });
      tl.to(el, { clipPath: `circle(142% at ${origin})` });
      if (inner) tl.to(inner, { scale: 1, duration: 1.9, ease: "power2.out" }, 0);
      ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => tl.play() });
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className={`fill ${className}`}>
      <div className="h-full w-full">{children}</div>
    </div>
  );
}

const TAGS = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p } as const;

/** Kinetic heading: words rise inside their own line box (no overflow into neighbours). */
export function Words({
  text,
  as = "h2",
  className = "h2",
  delay = 0,
}: {
  text: string;
  as?: keyof typeof TAGS;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const Tag = TAGS[as];
  const words = text.split(" ");
  return (
    <Tag
      className={className}
      aria-label={text}
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.045, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "105%" }, shown: { y: "0%" } }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Soft rise for text blocks. Final layout is reserved; only opacity/transform move. */
export function Fade({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "p" | "ul" | "li";
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}

/** Scroll-scrubbed porthole: a circular window that opens to the full image while its section scrolls through. */
export function Porthole({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        el,
        { clipPath: "circle(30% at 50% 50%)" },
        {
          clipPath: "circle(75% at 50% 50%)",
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top 85%", end: "top 15%", scrub: 0.6 },
        }
      );
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className={`absolute inset-0 ${className}`}>
      {children}
    </div>
  );
}

/** Re-measure ScrollTriggers once fonts and images have settled. */
export function ScrollRefresh() {
  useGSAP(() => {
    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  });
  return null;
}
