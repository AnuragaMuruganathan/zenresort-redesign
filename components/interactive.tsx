"use client";

import { useEffect, useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "./motion";
import Img, { type ImgName } from "./Img";
import { CONTACT } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Arrow / Home / End keys for a tablist with a roving tabindex. */
function tabKey(e: KeyboardEvent<HTMLButtonElement>, i: number, n: number, pick: (j: number) => void) {
  const map: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 };
  if (!(e.key in map)) return;
  e.preventDefault();
  const j = (map[e.key] + n) % n;
  pick(j);
  const tabs = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  tabs?.[j]?.focus();
}

const Chevron = ({ dir = "right" }: { dir?: "left" | "right" }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path
      d={dir === "right" ? "M6 3l5 5-5 5" : "M10 3L5 8l5 5"}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ---------------- Quote rotator: auto-advances, arrows only, no counters ---------------- */
export type Quote = { text: string; name: string; from: string };

export function QuoteRotator({ quotes, size = "h2", interval = 8000 }: { quotes: Quote[]; size?: "h2" | "lead"; interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = usePrefersReducedMotion();
  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % quotes.length), interval);
    return () => window.clearTimeout(id);
  }, [i, quotes.length, interval, paused, reduce]);
  const q = quotes[i];
  return (
    <div
      className="flex min-h-0 flex-col gap-4"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
    >
      <div className="relative grid min-h-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={i}
            className="m-0 flex flex-col gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <blockquote className={`m-0 ${size === "h2" ? "h2 !text-[clamp(24px,2.3vw,38px)]" : "lead"}`}>“{q.text}”</blockquote>
            <figcaption className="meta">
              <span className="font-medium">{q.name}</span>, {q.from}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      {quotes.length > 1 && (
        <div className="flex gap-2">
          <button className="burger" aria-label="Previous review" onClick={() => setI((v) => (v - 1 + quotes.length) % quotes.length)}>
            <Chevron dir="left" />
          </button>
          <button className="burger" aria-label="Next review" onClick={() => setI((v) => (v + 1) % quotes.length)}>
            <Chevron />
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- Tabs ---------------- */
export function Tabs({ tabs, label }: { tabs: { label: string; content: ReactNode }[]; label: string }) {
  const [active, setActive] = useState(0);
  const id = useId();
  return (
    <div className="flex min-h-0 flex-col gap-[clamp(12px,1.6vw,20px)]">
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            role="tab"
            id={`${id}-t${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-p${i}`}
            tabIndex={i === active ? 0 : -1}
            className="tab"
            onClick={() => setActive(i)}
            onKeyDown={(e) => tabKey(e, i, tabs.length, setActive)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          role="tabpanel"
          id={`${id}-p${active}`}
          aria-labelledby={`${id}-t${active}`}
          className="min-h-0"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {tabs[active].content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Accordion (one open at a time) ---------------- */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="flex flex-col">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className="rule">
            <button
              className="acc-q flex w-full items-center justify-between gap-4 py-[clamp(9px,1.3vh,14px)] text-left"
              aria-expanded={isOpen}
              aria-controls={`${id}-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="text-[17px] font-medium">{it.q}</span>
              <span className={`acc-i grid h-8 w-8 shrink-0 place-items-center rounded-full transition-[transform,background-color] duration-500 ${isOpen ? "rotate-45" : ""}`} style={{ boxShadow: "inset 0 0 0 1px currentColor" }} aria-hidden="true">
                <svg viewBox="0 0 12 12" width="12" height="12"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.3" /></svg>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-${i}`}
                  initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                  animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <p className="copy pb-3 pr-10">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- Expanding panels (morphing columns) ---------------- */
export type Panel = { title: string; sub: string; img: ImgName; alt: string; items: string[] };

export function ExpandingPanels({ panels }: { panels: Panel[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="seams flex h-full min-h-0 flex-col lg:flex-row">
      {panels.map((p, i) => {
        const on = i === active;
        return (
          <button
            key={p.title}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            aria-expanded={on}
            className="fill shade shade-strong group relative block h-[60vw] shrink-0 text-left transition-[flex-grow] duration-700 lg:h-auto lg:shrink lg:basis-0"
            style={{ flexGrow: on ? 2.4 : 1, transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
          >
            <Img name={p.img} alt={p.alt} />
            <div className="on-dark absolute inset-x-0 bottom-0 z-10 flex flex-col gap-2 p-[clamp(16px,2vw,32px)]">
              <h3 className="h2 !text-[clamp(24px,2.2vw,36px)]">{p.title}</h3>
              <p className="meta">{p.sub}</p>
              <ul
                className="m-0 flex list-none flex-wrap gap-2 p-0 transition-opacity duration-500"
                style={{ opacity: on ? 1 : 0 }}
                aria-hidden={!on}
              >
                {p.items.map((it) => (
                  <li key={it} className="chip">{it}</li>
                ))}
              </ul>
            </div>
          </button>
        );
      })}
    </div>
  );
}

/* ---------------- Hover list: rows on one side swap the photo on the other (ripple) ---------------- */
export type ListItem = { title: string; text: string; img: ImgName; alt: string; aside?: string };

export function HoverList({ items, heading, intro, imageSide = "left" }: { items: ListItem[]; heading: ReactNode; intro?: ReactNode; imageSide?: "left" | "right" }) {
  const [active, setActive] = useState(0);
  const image = (
    <div className="fill h-[70vw] lg:col-span-6 lg:h-auto">
      <AnimatePresence initial={false}>
        <motion.div
          key={active}
          className="absolute inset-0"
          initial={{ clipPath: "circle(0% at 50% 50%)" }}
          animate={{ clipPath: "circle(75% at 50% 50%)" }}
          transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
        >
          <Img name={items[active].img} alt={items[active].alt} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
  return (
    <div className="seams grid h-full lg:grid-cols-12">
      {imageSide === "left" && image}
      <div className="panel lg:col-span-6">
        {heading}
        {intro}
        <ul className="m-0 list-none p-0">
          {items.map((it, i) => (
            <li key={it.title} className="rule">
              <button
                className="group grid w-full grid-cols-[auto_1fr] items-baseline gap-x-4 py-[clamp(9px,1.5vh,16px)] text-left"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
              >
                {it.aside && <span className="meta w-[52px] tabular-nums">{it.aside}</span>}
                <span className={`relative block transition-transform duration-500 ${it.aside ? "" : "col-span-2"} ${i === active ? "translate-x-4" : "group-hover:translate-x-1"}`}>
                  <span
                    className={`absolute left-[-16px] top-[0.62em] h-[7px] w-[7px] rounded-full bg-current transition-transform duration-500 ${i === active ? "scale-100" : "scale-0"}`}
                    aria-hidden="true"
                  />
                  <span className="block text-[clamp(17px,1.35vw,20px)] font-medium">{it.title}</span>
                  {i === active && it.text && <span className="meta mt-1 block">{it.text}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {imageSide === "right" && image}
    </div>
  );
}

/* ---------------- Treatment explorer ---------------- */
export function TreatmentExplorer({ items, heading, intro, img, alt }: { items: { name: string; desc: string }[]; heading: ReactNode; intro: ReactNode; img: ImgName; alt: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="seams grid h-full lg:grid-cols-12">
      <div className="panel lg:col-span-8">
        {heading}
        {intro}
        <ul className="m-0 grid list-none grid-cols-2 content-start gap-x-6 p-0 sm:grid-cols-3">
          {items.map((t, i) => (
            <li key={t.name}>
              <button
                className={`w-full border-b py-[clamp(5px,0.85vh,9px)] text-left text-[16px] transition-[opacity,border-color] duration-300 ${i === active ? "border-current font-medium" : "border-[var(--line)] opacity-80 hover:opacity-100"}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
              >
                {t.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="seams grid min-h-0 bg-cream lg:col-span-4 lg:grid-rows-[minmax(0,1fr)_auto]">
        <div className="fill hidden lg:block">
          <Img name={img} alt={alt} />
        </div>
        <div className="on-dark flex min-h-[200px] flex-col justify-end bg-green p-[clamp(18px,2vw,30px)] lg:min-h-[150px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="flex flex-col gap-2"
              aria-live="polite"
            >
              <h3 className="h3">{items[active].name}</h3>
              <p className="copy">{items[active].desc}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Team switcher ---------------- */
export type Person = { name: string; role: string; bio: string; img: ImgName };

export function TeamSwitcher({ people, heading }: { people: Person[]; heading: ReactNode }) {
  const [active, setActive] = useState(0);
  const p = people[active];
  return (
    <div className="seams grid h-full lg:grid-cols-12">
      <div className="fill h-[90vw] lg:col-span-4 lg:h-auto">
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ clipPath: "circle(0% at 50% 40%)" }}
            animate={{ clipPath: "circle(80% at 50% 40%)" }}
            transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
          >
            <Img name={p.img} alt={p.name} position="50% 30%" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="panel lg:col-span-8">
        {heading}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            className="flex max-w-[640px] flex-col gap-2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: EASE }}
            aria-live="polite"
          >
            <h3 className="h3">{p.name}</h3>
            <p className="meta">{p.role}</p>
            <p className="copy">{p.bio}</p>
          </motion.div>
        </AnimatePresence>
        <div className="seams grid grid-cols-6" role="group" aria-label="Choose a team member">
          {people.map((m, i) => (
            <button
              key={m.name}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-pressed={i === active}
              aria-label={`${m.name}, ${m.role}`}
              className="fill aspect-square transition-[filter,opacity] duration-500"
              style={{ filter: i === active ? "none" : "grayscale(1)", opacity: i === active ? 1 : 0.75 }}
            >
              <Img name={m.img} alt="" tile position="50% 30%" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Villa switcher ---------------- */
export type Villa = { name: string; text: string; specs: [string, string][]; imgs: ImgName[]; book: string };

export function VillaSwitcher({ villas, heading }: { villas: Villa[]; heading: ReactNode }) {
  const [v, setV] = useState(0);
  const [img, setImg] = useState(0);
  const villa = villas[v];
  const id = useId();
  const pickVilla = (i: number) => {
    setV(i);
    setImg(0);
  };
  return (
    <div className="seams grid h-full lg:grid-cols-12">
      <div className="seams grid h-[110vw] min-h-0 grid-rows-[minmax(0,1fr)_auto] lg:col-span-7 lg:h-auto">
        <div className="fill">
          <AnimatePresence initial={false}>
            <motion.div
              key={`${v}-${img}`}
              className="absolute inset-0"
              initial={{ clipPath: "circle(0% at 50% 50%)" }}
              animate={{ clipPath: "circle(75% at 50% 50%)" }}
              transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
            >
              <Img name={villa.imgs[img]} alt={`${villa.name} interior`} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="seams grid h-[clamp(70px,13vh,120px)] grid-cols-4">
          {villa.imgs.map((name, i) => (
            <button key={name} className={`fill transition-opacity duration-300 ${i === img ? "opacity-100" : "opacity-60 hover:opacity-90"}`} onClick={() => setImg(i)} aria-label={`Show photo ${["one", "two", "three", "four"][i]} of ${villa.name}`} aria-pressed={i === img}>
              <Img name={name} alt="" tile />
              {i === img && <span className="absolute inset-x-0 bottom-0 h-[3px] bg-cream" aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>
      <div className="panel lg:col-span-5">
        {heading}
        <div role="tablist" aria-label="Villa type" className="flex flex-wrap gap-2">
          {villas.map((x, i) => (
            <button
              key={x.name}
              role="tab"
              id={`${id}-t${i}`}
              aria-selected={i === v}
              aria-controls={`${id}-p`}
              tabIndex={i === v ? 0 : -1}
              className="tab"
              onClick={() => pickVilla(i)}
              onKeyDown={(e) => tabKey(e, i, villas.length, pickVilla)}
            >
              {x.name}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={v}
            id={`${id}-p`}
            role="tabpanel"
            aria-labelledby={`${id}-t${v}`}
            className="flex flex-col gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <p className="copy">{villa.text}</p>
            <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-5">
              {villa.specs.map(([k, val]) => (
                <div key={k} className="rule col-span-2 grid grid-cols-subgrid py-[clamp(5px,0.8vh,8px)]">
                  <dt className="meta">{k}</dt>
                  <dd className="m-0 text-[16px]">{val}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </AnimatePresence>
        <div className="btns">
          <a href={villa.book} target="_blank" rel="noopener noreferrer" className="btn">
            <span>Book this villa</span>
            <span className="btn-dot"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Contact form: composes an email to the resort ---------------- */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const subject = `Enquiry from ${f.get("name")}`;
        const body = `${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}`;
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      <div>
        <label className="label" htmlFor="cf-name">Name</label>
        <input id="cf-name" name="name" className="field" autoComplete="name" required />
      </div>
      <div>
        <label className="label" htmlFor="cf-email">Email</label>
        <input id="cf-email" name="email" type="email" className="field" autoComplete="email" spellCheck={false} required />
      </div>
      <div>
        <label className="label" htmlFor="cf-msg">Retreat, dates and anything we should know</label>
        <textarea id="cf-msg" name="message" rows={3} className="field" required />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn">
          <span>Send enquiry</span>
          <span className="btn-dot"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </button>
        <p className="meta" aria-live="polite">{sent ? "Your email app has opened with the message ready to send." : "We reply within one working day."}</p>
      </div>
    </form>
  );
}
