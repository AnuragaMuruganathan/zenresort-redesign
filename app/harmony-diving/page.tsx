import type { Metadata } from "next";
import Link from "next/link";
import Img from "@/components/Img";
import { Btn, Rings } from "@/components/ui";
import { Fade, Ripple, Words } from "@/components/motion";
import { Tabs } from "@/components/interactive";
import { booking } from "@/lib/site";

export const metadata: Metadata = {
  title: "Zen Harmony Diving",
  description: "Scuba and freediving in North Bali, integrated with Ayurveda, yoga and pranayama. PADI-affiliated dive centre on site.",
};

type Row = { name: string; note: string; price: string; href: string; cta: string };

const NEW: Row[] = [
  { name: "3 nights Harmony Diving", note: "4 Ayurvedic treatments, daily pranayama", price: "From $1,164", href: booking("UCHD3"), cta: "Book" },
  { name: "5 nights Harmony Diving", note: "5 Ayurvedic treatments, daily pranayama", price: "From $1,776", href: booking("UCHD5"), cta: "Book" },
  { name: "5 nights Open Water certification", note: "PADI Open Water course", price: "From $1,820", href: "/contact", cta: "Enquire" },
  { name: "8 nights Open Water certification", note: "6 Ayurvedic treatments, daily pranayama", price: "From $2,962", href: "/contact", cta: "Enquire" },
];
const CERTIFIED: Row[] = [
  { name: "4 nights Harmony Diving", note: "4 Ayurvedic treatments, daily pranayama", price: "From $1,509", href: booking("CHD4"), cta: "Book" },
  { name: "5 nights Advanced Open Water", note: "5 Ayurvedic treatments, daily pranayama", price: "From $1,890", href: "/contact", cta: "Enquire" },
  { name: "7 nights Harmony Diving", note: "6 Ayurvedic treatments, daily pranayama", price: "From $2,575", href: booking("CHD7"), cta: "Book" },
];
const FREE: Row[] = [
  { name: "3 nights Harmony Freediving", note: "Breath-hold technique with yoga and pranayama", price: "From $1,185", href: "/contact", cta: "Enquire" },
  { name: "5 nights Harmony Freediving", note: "Confined and open-water sessions", price: "From $1,656", href: "/contact", cta: "Enquire" },
  { name: "8 nights Harmony Freediving", note: "Towards PADI Freediver certification", price: "From $2,438", href: "/contact", cta: "Enquire" },
];

function Rows({ rows }: { rows: Row[] }) {
  return (
    <ul className="m-0 list-none p-0">
      {rows.map((r) => {
        const ext = r.href.startsWith("http");
        return (
          <li key={r.name} className="rule">
            <Link
              href={r.href}
              {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-6 py-[clamp(9px,1.4vh,15px)] sm:grid-cols-[1.2fr_1.2fr_auto_auto]"
            >
              <span className="h3 font-normal transition-transform duration-500 group-hover:translate-x-1.5">{r.name}</span>
              <span className="meta order-3 col-span-2 sm:order-none sm:col-span-1">{r.note}</span>
              <span className="text-[16px] font-medium tabular-nums">{r.price}</span>
              <span className="hidden text-[16px] sm:inline">{r.cta} →</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function Diving() {
  return (
    <>
      {/* 1. Hero: text | tall diver | stacked reef */}
      <section className="frame bg-green on-dark" aria-label="Zen Harmony Diving">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel relative lg:col-span-5">
            <Rings className="bottom-[-120px] left-[-120px] h-[340px] w-[340px]" />
            <Words as="h1" className="display" text="Zen Harmony Diving" />
            <Fade>
              <p className="lead">Breath and ocean as one practice: Ayurveda, yoga and meditation with the freedom of the sea.</p>
            </Fade>
            <div className="btns">
              <Btn href="#programmes" variant="light">Diving retreats</Btn>
              <Btn href="/contact" variant="line-light">Enquire</Btn>
            </div>
          </div>
          <Ripple className="h-[100vw] lg:col-span-3 lg:h-auto" origin="50% 0%">
            <Img name="dive-lotus" portrait alt="A diver meditating in lotus position underwater" priority />
          </Ripple>
          <div className="seams grid h-[90vw] lg:col-span-4 lg:h-auto lg:grid-rows-2">
            <Ripple origin="100% 0%" delay={0.15}><Img name="dive-canyon" alt="A diver gliding through a coral canyon" /></Ripple>
            <Ripple origin="100% 100%" delay={0.3}><Img name="dive-reef" alt="A diver beside soft coral" /></Ripple>
          </div>
        </div>
      </section>

      {/* 2. Underwater / on land split */}
      <section className="frame bg-green" aria-label="The philosophy of harmony diving">
        <div className="seams grid h-full lg:grid-cols-2">
          {[
            { img: "dive-blue", alt: "A diver in deep blue water", t: "Underwater", d: "Rhythmic, controlled breathing becomes a moving meditation among North Bali’s marine life." },
            { img: "dive-pool", alt: "Divers training in the pool", t: "On land", d: "Yoga, pranayama and meditation master the breath, so you move from fear to trust and stay calm under pressure." },
          ].map((h, i) => (
            <div key={h.t} className="fill shade h-[100vw] lg:h-auto">
              <Ripple className="absolute inset-0" origin={i ? "100% 50%" : "0% 50%"}>
                <Img name={h.img as "dive-blue" | "dive-pool"} alt={h.alt} />
              </Ripple>
              <div className="on-dark absolute inset-x-0 bottom-0 z-10 flex max-w-[560px] flex-col gap-3 p-[clamp(20px,3vw,48px)]">
                {i === 0 && <Words text="Breath meets ocean" />}
                <h3 className="h3">{h.t}</h3>
                <p className="copy">{h.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Pillars */}
      <section className="frame bg-cream" aria-label="The Zen Harmony Diving pillars">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel lg:col-span-6">
            <Words text="Four wellness practices with every dive" />
            <Fade as="ul" className="m-0 list-none p-0">
              {[
                ["Ayurvedic consultation", "Four-hand massages and treatments for recovery between dives."],
                ["Daily yoga, pranayama & meditation", "Sunrise sessions for clarity and respiratory control."],
                ["Zentsu relaxation", "Supported, rhythmic floating in our infinity pool."],
                ["Forest bathing", "Time in the forest, herb garden and organic farm."],
              ].map(([t, d]) => (
                <li key={t} className="rule flex flex-col gap-0.5 py-[clamp(8px,1.3vh,14px)]">
                  <span className="h3 font-normal">{t}</span>
                  <span className="meta">{d}</span>
                </li>
              ))}
            </Fade>
          </div>
          <div className="seams grid h-[90vw] grid-rows-[minmax(0,3fr)_minmax(0,2fr)] lg:col-span-6 lg:h-auto">
            <Ripple origin="50% 0%"><Img name="dive-boat" alt="Divers preparing on the boat" /></Ripple>
            <div className="seams grid min-h-0 grid-cols-3">
              <Ripple origin="0% 50%" delay={0.1}><Img name="macro-1" alt="A nudibranch on the reef" tile /></Ripple>
              <Ripple origin="50% 50%" delay={0.2}><Img name="macro-2" alt="Shrimp in an anemone" tile /></Ripple>
              <Ripple origin="100% 50%" delay={0.3}><Img name="macro-3" alt="A leaf sheep sea slug" tile /></Ripple>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Programmes */}
      <section id="programmes" className="frame bg-ivory" aria-label="Diving retreat programmes">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel lg:col-span-8">
            <Words text="Choose your diving retreat" />
            <Fade>
              <p className="copy max-w-[640px]">
                Villa, full board with boat lunches, instruction, equipment, permits, transfers and daily practice included.
              </p>
            </Fade>
            <Tabs
              label="Diver level"
              tabs={[
                { label: "New to diving", content: <Rows rows={NEW} /> },
                { label: "Certified divers", content: <Rows rows={CERTIFIED} /> },
                { label: "Freediving", content: <Rows rows={FREE} /> },
              ]}
            />
          </div>
          <Ripple className="h-[70vw] lg:col-span-4 lg:h-auto" origin="100% 50%">
            <Img name="macro-5" alt="A colourful sea slug on coral" />
          </Ripple>
        </div>
      </section>

      {/* 5. Dive sites */}
      <section className="frame bg-green on-dark" aria-label="North Bali dive sites">
        <div className="seams grid h-full grid-rows-[auto_minmax(0,1fr)]">
          <div className="wrap flex flex-wrap items-end justify-between gap-4 pt-[clamp(20px,3vw,40px)] pb-[clamp(14px,2vw,24px)]">
            <Words text="North Bali dive sites" />
            <p className="copy max-w-[460px]">PADI-affiliated dive centre on site, from a first breath underwater to advanced certification.</p>
          </div>
          <div className="seams grid min-h-0 grid-cols-2 lg:grid-cols-4">
            {[
              ["Menjangan Island", "Wall dives and coral gardens in West Bali National Park.", "dive-reef"],
              ["Seahorse night dive", "Seahorses and mimic octopus on black volcanic sand.", "macro-4"],
              ["Puri Jati", "One of Indonesia’s great macro dives.", "macro-2"],
              ["USAT Liberty wreck", "A WWII cargo ship turned coral reef at Tulamben.", "dive-wreck"],
            ].map(([t, d, img], i) => (
              <div key={t} className="fill shade h-[80vw] lg:h-auto">
                <Ripple className="absolute inset-0" origin="50% 100%" delay={i * 0.1}>
                  <Img name={img as "dive-reef"} alt={t} />
                </Ripple>
                <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1.5 p-[clamp(14px,1.6vw,24px)]">
                  <h3 className="h3">{t}</h3>
                  <p className="meta">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Begin your descent (last) */}
      <section className="frame frame--last bg-cream" aria-label="Begin your descent">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel lg:col-span-7">
            <Words text="Begin your descent" />
            <Fade>
              <p className="lead max-w-[600px]">
                Whether it is your first breath underwater or your hundredth dive, we meet you where you are, and dive to
                protect the reefs we love.
              </p>
            </Fade>
            <div className="btns">
              <Btn href="/contact">Enquire</Btn>
              <Btn href="/wellness-retreats" variant="ghost">Wellness retreats</Btn>
            </div>
          </div>
          <Ripple className="h-[60vw] lg:col-span-5 lg:h-auto" origin="100% 50%">
            <Img name="pool" alt="The infinity pool, where Zentsu floating sessions take place" />
          </Ripple>
        </div>
      </section>
    </>
  );
}
