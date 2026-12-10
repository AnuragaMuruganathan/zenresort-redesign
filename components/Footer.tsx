"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { NAV, CONTACT, SOCIAL } from "@/lib/site";
import { Logo, Rings } from "./ui";

/** Compact footer. Its real height is written to --footer-h so the last section + footer fill exactly one screen. */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer ref={ref} className="site-footer relative overflow-clip">
      <Rings className="right-[-60px] top-[-80px] h-[340px] w-[340px]" />
      <div className="wrap relative grid gap-6 pb-5 pt-9 md:grid-cols-12 md:gap-4">
        <div className="md:col-span-3">
          <Link href="/" aria-label="Zen Resort Bali, home">
            <Logo light className="h-9 w-auto" />
          </Link>
          <p className="meta mt-3 max-w-[260px]">Ayurveda, yoga and wellness retreats in North Bali.</p>
        </div>
        <nav aria-label="Footer" className="f-links grid grid-cols-2 content-start gap-x-6 gap-y-0 sm:grid-cols-4 lg:gap-y-1.5 md:col-span-5">
          <Link href="/" className="tlink w-fit">Home</Link>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="tlink w-fit">
              {n.label}
            </Link>
          ))}
          <Link href="/contact#travel" className="tlink w-fit">Travel</Link>
        </nav>
        <div className="f-links flex flex-col gap-0 md:col-span-3 lg:gap-1.5">
          <a href={`mailto:${CONTACT.email}`} className="tlink w-fit">{CONTACT.email}</a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="tlink w-fit">
            WhatsApp {CONTACT.phone}
          </a>
          <p className="meta">{CONTACT.address.join(", ")}</p>
        </div>
        <div className="f-links flex gap-4 md:col-span-1 md:flex-col md:gap-0 lg:gap-1.5">
          {SOCIAL.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="tlink w-fit">
              {s.label}
            </a>
          ))}
        </div>
      </div>
      <div className="wrap relative border-t border-[rgb(243_238_228/0.18)] py-3 text-[14px] opacity-75">
        © {new Date().getFullYear()} Zen Resort Bali. All rights reserved.
      </div>
    </footer>
  );
}
