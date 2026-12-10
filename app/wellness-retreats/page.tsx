import type { Metadata } from "next";
import Link from "next/link";
import Img, { type ImgName } from "@/components/Img";
import { Btn, Rings } from "@/components/ui";
import { Fade, Ripple, Words } from "@/components/motion";
import { HoverList, Tabs } from "@/components/interactive";
import { booking, CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wellness retreats",
  description: "Ayurvedic wellness retreats in North Bali: rejuvenation, purification, stress release and complete lifestyle resets.",
};

type Programme = { name: string; desc: string; length: string; price: string; href: string };

const FOCUSED: Programme[] = [
  { name: "Relaxation", desc: "A short nervous-system reset with tailored treatments.", length: "3 nights, 7 treatments", price: "Enquire", href: "/contact" },
  { name: "Rejuvenation", desc: "Restore vital energy and relieve deep fatigue.", length: "5 nights, 10 treatments", price: "From $1,871", href: booking("Ayur5") },
  { name: "Detox & purification", desc: "Cleanse the system and release built-up tension.", length: "7 nights, 13 treatments", price: "From $2,556", href: booking("Ayur7") },
  { name: "Stress release", desc: "Shirodhara and energy care for overwhelm and burnout.", length: "7 or 13 nights, 17 to 29 treatments", price: "From $2,811", href: booking("Ayur7Stress") },
  { name: "Slimming", desc: "Herbal scrubs and metabolic care for lasting health goals.", length: "Tailored length", price: "Enquire", href: "/contact" },
];

const RESET: Programme[] = [
  { name: "Complete health reset", desc: "For long-standing imbalances and deep fatigue.", length: "13 nights, 25 treatments", price: "Enquire", href: "/contact" },
  { name: "Complete wellness reset", desc: "Our fullest path to sustainable health routines for life.", length: "21 nights, 36 treatments", price: "Enquire", href: "/contact" },
  { name: "Stress release, extended", desc: "The full thirteen-night stress-release journey.", length: "13 nights, 29 treatments", price: "Book online", href: booking("Ayur13Stress") },
  { name: "Zen Harmony Diving", desc: "Scuba or freediving with pranayama and Ayurveda.", length: "3 to 8 nights, 4 to 6 treatments", price: "From $1,164", href: "/harmony-diving#programmes" },
];

function Ledger({ rows }: { rows: Programme[] }) {
  return (
    <ul className="m-0 list-none p-0">
      {rows.map((r) => {
        const ext = r.href.startsWith("http");
        return (
          <li key={r.name} className="rule">
            <Link
              href={r.href}
              {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-6 py-[clamp(8px,1.2vh,14px)] sm:grid-cols-[1.1fr_1.4fr_auto]"
            >
              <span className="h3 font-normal transition-transform duration-500 group-hover:translate-x-1.5">{r.name}</span>
              <span className="meta order-3 col-span-2 sm:order-none sm:col-span-1">
                {r.desc}
                <span className="block opacity-80">{r.length}</span>
              </span>
              <span className="flex items-center gap-3 text-[16px] font-medium tabular-nums">
                {r.price}
                <span className="grid h-8 w-8 place-items-center rounded-full transition-transform duration-500 group-hover:translate-x-1" style={{ boxShadow: "inset 0 0 0 1px currentColor" }} aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

const INCLUDED: [string, string, ImgName?][] = [
  ["Private villa", "Sunrise, Sunset or Premium plunge-pool villa.", "villa-premium-2"],
  ["Consultation & care", "A constitutional analysis and regular check-ins."],
  ["Full board dining", "Three organic meals daily, tailored to you.", "table-pool"],
  ["Private transfers", "Airport or hotel transfers, both ways."],
  ["Daily practice", "Sunrise and sunset yoga, pranayama and meditation.", "yoga-rooftop"],
  ["A sanctuary of nature", "Forest, moringa farm, herb garden and quiet decks."],
  ["Daily touches", "Tropical fruit, fresh flowers and unlimited mineral water."],
];

const DAY = [
  { aside: "06:00", title: "Sunrise meditation & pranayama", text: "Overlooking the Bali Sea.", img: "sea-sunset", alt: "Sunrise over the Bali Sea" },
  { aside: "07:00", title: "Guided morning yoga", text: "On the rooftop shala.", img: "yoga-rooftop", alt: "Morning yoga on the rooftop" },
  { aside: "08:00", title: "Nourishing breakfast", text: "Tailored to your dietary needs.", img: "plated", alt: "A nourishing plated breakfast" },
  { aside: "09:30", title: "Four-hand Ayurvedic treatments", text: "With your personal health check-in.", img: "four-hand", alt: "Four-hand massage" },
  { aside: "13:00", title: "Three-course farm-to-table lunch", text: "Fresh from our organic farm.", img: "moringa-soup", alt: "Moringa soup" },
  { aside: "14:30", title: "Time to rest & reflect", text: "Forest walks, the infinity pool, a book.", img: "retreat-pool", alt: "A guest floating in the infinity pool" },
  { aside: "17:00", title: "Sunset yoga & meditation", text: "Gentle, restorative practice.", img: "yoga-hall", alt: "The open-air yoga hall" },
  { aside: "19:00", title: "Relaxed evening dinner", text: "Above the valley, beneath the stars.", img: "night-lights", alt: "Lantern-lit evening at Zen" },
] as const;

export default function Retreats() {
  return (
    <>
      {/* 1. Hero */}
      <section className="frame bg-cream" aria-label="Zen wellness retreats">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel relative lg:col-span-5">
            <Words as="h1" className="display" text="Zen wellness retreats" />
            <Fade>
              <p className="lead">
                Structured, unhurried programmes for burnout, a lifestyle reset, or simply a quiet space to slow down.
              </p>
            </Fade>
            <div className="btns">
              <Btn href={booking()}>Book a retreat</Btn>
              <Btn href="#programmes" variant="ghost">Find your retreat</Btn>
            </div>
          </div>
          <Ripple className="h-[80vw] lg:col-span-7 lg:h-auto" origin="0% 50%">
            <Img name="retreat-sunset" alt="Sunset over the forest and sea from Zen" priority />
          </Ripple>
        </div>
      </section>

      {/* 2. Approach */}
      <section className="frame bg-ivory" aria-label="Our approach">
        <div className="seams grid h-full lg:grid-cols-12">
          <Ripple className="h-[70vw] lg:col-span-5 lg:h-auto" origin="50% 100%">
            <Img name="pranayama" alt="A teacher guiding pranayama breathing" />
          </Ripple>
          <div className="seams grid min-h-0 lg:col-span-7 lg:grid-rows-[auto_minmax(0,1fr)]">
            <div className="panel !pb-2">
              <Words text="Four principles behind every retreat" />
            </div>
            <div className="seams grid min-h-0 sm:grid-cols-2">
              {[
                ["Daily structure", "Yoga, pranayama, meditation and Ayurvedic treatments, flexible to your energy each day."],
                ["Expert-led personalisation", "A private consultation in your first two days shapes every treatment."],
                ["Accessible practices", "Gentle, not strenuous, led by teachers with over 20 years of experience."],
                ["Holistic nourishment", "Organic farm-to-table meals and quiet natural spaces for reflection."],
              ].map(([t, d], i) => (
                <Fade key={t} delay={i * 0.06} className="flex flex-col justify-center gap-2 bg-cream p-[clamp(18px,2vw,32px)]">
                  <h3 className="h3">{t}</h3>
                  <p className="copy">{d}</p>
                </Fade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Programmes */}
      <section id="programmes" className="frame bg-green on-dark" aria-label="Choose your retreat">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="seams grid min-h-0 lg:col-span-4 lg:grid-rows-[auto_minmax(0,1fr)]">
            <div className="panel relative">
              <Words text="Choose your retreat" />
              <Fade>
                <p className="copy">Every programme includes your villa, full board, daily practice and private transfers.</p>
              </Fade>
            </div>
            <Ripple className="hidden lg:block" origin="50% 100%">
              <Img name="retreat-spring" tile alt="A guest bathing in the forest spring pool" position="50% 40%" />
            </Ripple>
          </div>
          <div className="panel lg:col-span-8">
            <Tabs
              label="Retreat series"
              tabs={[
                { label: "Focused wellbeing", content: <Ledger rows={FOCUSED} /> },
                { label: "Complete lifestyle reset", content: <Ledger rows={RESET} /> },
              ]}
            />
          </div>
        </div>
      </section>

      {/* 4. Included: bento */}
      <section className="frame bg-cream" aria-label="Included in every retreat">
        <div className="seams grid h-full grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          <div className="fill shade col-span-2 h-[60vw] lg:col-span-1 lg:h-auto">
            <Ripple className="absolute inset-0" origin="0% 0%">
              <Img name="housekeeping" portrait alt="A villa prepared with fresh flowers" />
            </Ripple>
            <div className="on-dark absolute inset-x-0 bottom-0 z-10 p-[clamp(16px,2vw,28px)]">
              <Words text="Included in every retreat" />
            </div>
          </div>
          {INCLUDED.map(([t, d, img], i) =>
            img ? (
              <div key={t} className="fill shade h-[50vw] lg:h-auto">
                <Ripple className="absolute inset-0" origin="50% 100%" delay={i * 0.08}>
                  <Img name={img} alt={t} />
                </Ripple>
                <div className="on-dark absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1.5 p-[clamp(16px,1.8vw,28px)]">
                  <h3 className="h3">{t}</h3>
                  <p className="meta">{d}</p>
                </div>
              </div>
            ) : (
              <Fade key={t} delay={i * 0.05} className={`flex flex-col justify-end gap-2 p-[clamp(16px,1.8vw,28px)] ${i % 2 ? "bg-green on-dark" : "bg-ivory"}`}>
                <h3 className="h3">{t}</h3>
                <p className="meta">{d}</p>
              </Fade>
            )
          )}
        </div>
      </section>

      {/* 5. A day at Zen */}
      <section id="day" className="frame bg-ivory" aria-label="A day at Zen">
        <HoverList items={[...DAY]} heading={<Words text="A day at Zen" />} imageSide="right" />
      </section>

      {/* 6. Enquire (last) */}
      <section className="frame frame--last bg-green on-dark" aria-label="Not sure where to start">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel relative lg:col-span-7">
            <Rings className="right-[-60px] top-[-90px] h-[280px] w-[280px]" />
            <Words text="Not sure where to start?" />
            <Fade>
              <p className="lead max-w-[560px]">Tell us what you are looking for and we will help you find the right retreat.</p>
            </Fade>
            <div className="btns">
              <Btn href="/contact" variant="light">Enquire</Btn>
              <Btn href={CONTACT.whatsapp} variant="line-light">WhatsApp us</Btn>
            </div>
          </div>
          <Ripple className="h-[60vw] lg:col-span-5 lg:h-auto" origin="100% 50%">
            <Img name="retreat-flower" alt="A Balinese woman with a frangipani flower" position="50% 35%" />
          </Ripple>
        </div>
      </section>
    </>
  );
}
