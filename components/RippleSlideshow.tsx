"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "gsap";
import { usePrefersReducedMotion } from "./motion";
import Img, { type ImgName } from "./Img";

export type Slide = { img: ImgName; line: string; alt: string; position?: string };

const HOLD = 6200;
const ORIGINS = ["68% 58%", "30% 40%", "75% 30%", "50% 70%", "25% 65%", "62% 42%", "40% 50%"];

/**
 * Full-bleed slideshow. Each new photo opens as an expanding ripple circle over the previous one.
 * Runs on its own: no play/pause control, no counters. Thin progress lines only.
 * Pauses while the pointer rests on the text/controls or focus is inside them; never autoplays under reduced motion.
 */
export default function RippleSlideshow({
  slides,
  title,
  actions,
}: {
  slides: Slide[];
  title: ReactNode;
  actions: ReactNode;
}) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = usePrefersReducedMotion();
  const [mounted, setMounted] = useState<Set<number>>(() => new Set([0, 1]));
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const prev = useRef(0);
  const z = useRef(1);

  // Transition to `current` with a ripple.
  useEffect(() => {
    const from = prev.current;
    if (from === current) return;
    const el = layers.current[current];
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    z.current += 1;
    gsap.set(el, { zIndex: z.current, autoAlpha: 1 });
    const img = el.querySelector("img");
    const origin = ORIGINS[current % ORIGINS.length];
    const tl = gsap.timeline({
      onComplete: () => {
        layers.current.forEach((l, i) => i !== current && l && gsap.set(l, { autoAlpha: 0 }));
      },
    });
    if (reduce) {
      tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.6 });
    } else {
      tl.fromTo(
        el,
        { clipPath: `circle(0% at ${origin})` },
        { clipPath: `circle(150% at ${origin})`, duration: 1.8, ease: "power3.inOut" }
      );
      if (img) tl.fromTo(img, { scale: 1.16 }, { scale: 1.04, duration: HOLD / 1000 + 1.8, ease: "none" }, 0);
    }
    prev.current = current;
    return () => {
      tl.kill();
    };
  }, [current]);

  const go = (i: number) => {
    setMounted((m) => new Set(m).add(i).add((i + 1) % slides.length));
    setCurrent(i);
  };
  // One CSS clock drives both the advance and the progress line, so pausing freezes both.
  const clock = { animation: `zbar ${HOLD}ms linear forwards`, animationPlayState: paused ? "paused" : "running" } as const;

  return (
    <div className="absolute inset-0 bg-green" aria-roledescription="carousel" aria-label="Zen Resort Bali">
      {slides.map((s, i) => (
        <div
          key={s.img}
          ref={(el) => {
            layers.current[i] = el;
          }}
          className="absolute inset-0 overflow-clip"
          style={{ zIndex: i === 0 ? 1 : 0, visibility: i === 0 ? "visible" : "hidden" }}
          aria-hidden={i !== current}
        >
          {mounted.has(i) && <Img name={s.img} alt={s.alt} tall priority={i === 0} position={s.position} />}
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 z-[200] bg-[linear-gradient(90deg,rgb(13_24_18/0.62)_0%,rgb(13_24_18/0.18)_55%,rgb(13_24_18/0)_80%),linear-gradient(0deg,rgb(13_24_18/0.55)_0%,rgb(13_24_18/0)_45%)]" />
      {!reduce && <span key={`clock-${current}`} className="absolute h-0 w-0" style={clock} onAnimationEnd={() => go((current + 1) % slides.length)} aria-hidden="true" />}
      <div className="pointer-events-none absolute inset-0 z-[210] flex flex-col justify-end">
        <div
          className="wrap pointer-events-auto flex items-end justify-between gap-6 pb-[clamp(24px,4vw,56px)]"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
        >
          <div className="on-dark flex min-w-0 max-w-[880px] flex-1 flex-col gap-[clamp(14px,1.6vw,22px)]">
            {title}
            <p className="lead relative h-[1.6em] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={current}
                  className="absolute left-0 top-0 whitespace-nowrap"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-110%" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  {slides[current].line}
                </motion.span>
              </AnimatePresence>
            </p>
            {actions}
          </div>
          <div className="hidden shrink-0 gap-1.5 sm:flex" role="tablist" aria-label="Choose a photo">
            {slides.map((s, i) => (
              <button
                key={s.img}
                role="tab"
                aria-selected={i === current}
                aria-label={s.line}
                onClick={() => go(i)}
                className="group relative grid h-11 w-9 place-items-center"
              >
                <span className="relative block h-[2px] w-full overflow-hidden bg-[rgb(243_238_228/0.35)]">
                  {i === current && <span key={`bar-${current}`} className="absolute inset-0 origin-left bg-cream" style={reduce ? undefined : clock} />}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
