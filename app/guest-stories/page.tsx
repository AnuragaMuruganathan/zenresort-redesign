import type { Metadata } from "next";
import Img, { type ImgName } from "@/components/Img";
import { Btn } from "@/components/ui";
import { Fade, Ripple, Words } from "@/components/motion";
import { QuoteRotator } from "@/components/interactive";
import { REVIEWS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Guest stories",
  description: "In their own words: guests on Ayurveda, yoga, diving and the people of Zen Resort Bali.",
};

const FILM: { img: ImgName; name: string; from: string; quote: string }[] = [
  { img: "story-teresa", name: "Teresa Synnove", from: "Sweden, 2023", quote: "It is beyond any expectations I could possibly have had." },
  { img: "story-botsitso", name: "Botsitso R. Molenko", from: "South Africa, 2025", quote: "Waking up to the sunrise and resetting at that pace is just so amazing." },
  { img: "story-ferdinand", name: "Ferdinand Habsburg", from: "Austria, 2020", quote: "The mind can be slowed down. This is a great place to learn how." },
  { img: "story-neil", name: "Dr Neil Kobrin", from: "USA, 2016", quote: "Zen is a piece of paradise. I have never known people more caring." },
  { img: "story-lori", name: "Lori Dawn Schoolcraft", from: "USA, 2025", quote: "A place that gently guides you home to yourself." },
  { img: "story-anders", name: "Anders Nillsson", from: "Sweden and USA, 2022", quote: "Care, wisdom and a quiet that stays with you." },
  { img: "story-andrea", name: "Andrea Valkarti", from: "Slovenia, 2018", quote: "Nature, people, and something unexpected in yourself." },
  { img: "story-nicollo", name: "Nicollo Sama", from: "Italy and Australia, 2020", quote: "Food that truly heals, made with love." },
];

const WRITTEN = [
  {
    text: "If you are looking for a week of wonderful Ayurveda treatments, yoga, self-reflection and stillness, this is your place. The massages were the best I ever had.",
    name: "Marieke V.",
    from: "Netherlands, travelled solo",
  },
  {
    text: "This is where Ayurveda truly comes to life: personally tailored treatments, heavenly four-hand massages and food grown on the resort’s own land.",
    name: "Stepan Suvorov",
    from: "travelled with friends",
  },
  {
    text: "Having worked in hospitality for 12 years, none will be as memorable as my stay at Zen. From pick-up to drop-off, I felt at home with family.",
    name: "Manon R.",
    from: "London, five-day stay",
  },
  {
    text: "This place is next level: the beauty, serenity, gardens, views, and the service and treatments. Everything was impeccable.",
    name: "Leigh Bartholomaeus",
    from: "travelled with family",
  },
  {
    text: "Zen Resort has such a special energy. You have to come and feel it; it cannot be described.",
    name: "Nadja N.",
    from: "May 2024, travelled solo",
  },
];

export default function Stories() {
  return (
    <>
      {/* 1. Hero */}
      <section className="frame h-[80svh] bg-green" aria-label="Guest stories">
        <Ripple className="absolute inset-0 shade" origin="50% 60%">
          <Img name="lantern" tall alt="A lantern lit beside the pool at dusk" priority />
        </Ripple>
        <div className="on-dark absolute inset-x-0 bottom-0 z-10">
          <div className="wrap grid items-end gap-x-10 gap-y-4 pb-[clamp(24px,4vw,56px)] lg:grid-cols-12">
            <Words as="h1" className="display lg:col-span-6" text="Guest stories" />
            <Fade className="lg:col-span-6">
              <p className="lead">
                Guests arrive for Ayurveda, yoga or stillness. What they write about afterwards is nearly always the same:
                the nature, the people, and something they did not expect to find in themselves.
              </p>
            </Fade>
          </div>
        </div>
      </section>

      {/* 2. Faces grid */}
      <section className="frame bg-ivory" aria-label="In their words">
        <div className="seams grid h-full grid-rows-[auto_minmax(0,1fr)]">
          <div className="wrap flex flex-wrap items-end justify-between gap-4 pt-[clamp(20px,3vw,40px)] pb-[clamp(14px,2vw,24px)]">
            <Words text="In their words" />
            <p className="copy max-w-[460px]">Hover a face to read what they told us.</p>
          </div>
          <div className="seams grid min-h-0 grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {FILM.map((f, i) => (
              <figure key={f.name} className="fill group m-0 h-[56vw] lg:h-auto" tabIndex={0}>
                <Ripple className="absolute inset-0" origin="50% 50%" delay={(i % 4) * 0.08}>
                  <Img name={f.img} alt={f.name} />
                </Ripple>
                <figcaption className="on-dark absolute inset-0 z-10 flex flex-col justify-end gap-1 bg-[linear-gradient(0deg,rgb(13_24_18/0.82),rgb(13_24_18/0)_60%)] p-[clamp(12px,1.4vw,20px)]">
                  <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr] group-focus:grid-rows-[1fr]">
                    <span className="overflow-hidden text-[16px] leading-snug">“{f.quote}”</span>
                  </span>
                  <span className="text-[16px] font-medium">{f.name}</span>
                  <span className="meta">{f.from}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Written reviews (last) */}
      <section className="frame frame--last bg-cream" aria-label="Written reviews">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel lg:col-span-8">
            <QuoteRotator quotes={WRITTEN} />
            <div className="btns">
              <Btn href={REVIEWS.tripadvisor}>Tripadvisor</Btn>
              <Btn href={REVIEWS.google} variant="ghost">Google reviews</Btn>
            </div>
          </div>
          <Ripple className="hidden lg:col-span-4 lg:block" origin="100% 50%">
            <Img name="host-welcome" alt="The Zen team" />
          </Ripple>
        </div>
      </section>
    </>
  );
}
