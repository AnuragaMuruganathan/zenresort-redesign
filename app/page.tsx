import Link from "next/link";
import Img from "@/components/Img";
import RippleSlideshow, { type Slide } from "@/components/RippleSlideshow";
import { Btn, Rings } from "@/components/ui";
import { Fade, Porthole, Ripple, Words } from "@/components/motion";
import { QuoteRotator } from "@/components/interactive";
import { booking, REVIEWS } from "@/lib/site";

const SLIDES: Slide[] = [
  { img: "hero-nature", line: "The healing power of nature", alt: "Forest canopy above the Bali Sea in North Bali" },
  { img: "hero-ayurveda", line: "Authentic Ayurveda", alt: "Shirodhara oil treatment at Amaris Spa", position: "50% 40%" },
  { img: "hero-pause", line: "Space to pause", alt: "Villa doors opening onto rice fields and the sea" },
  { img: "hero-balance", line: "Finding balance", alt: "Morning yoga in the open-air pavilion" },
  { img: "hero-waters", line: "Sacred waters & forest bathing", alt: "Water purification ceremony at the forest spring" },
  { img: "hero-acceptance", line: "Self-acceptance", alt: "A guest in prayer among the banyan roots" },
  { img: "hero-traditions", line: "Living Balinese traditions", alt: "A Balinese priest blessing guests" },
];

const RETREATS = [
  { name: "Rejuvenation", detail: "5 nights", extra: "10 treatments", price: "from $1,871" },
  { name: "Detox & purification", detail: "7 nights", extra: "13 treatments", price: "from $2,556" },
  { name: "Stress release", detail: "7 or 13 nights", extra: "17 to 29 treatments", price: "from $2,811" },
  { name: "Complete wellness reset", detail: "21 nights", extra: "36 treatments", price: "on request" },
];

const PILLARS = [
  { img: "pillar-ayurveda", title: "Ayurveda", line: "Ancient healing for the modern world", href: "/ayurveda" },
  { img: "pillar-food", title: "Nourishment", line: "Farm-to-table cuisine, grown on our soil", href: "/the-resort#cuisine" },
  { img: "pillar-yoga", title: "Yoga, pranayama & meditation", line: "Breath, movement and stillness", href: "/ayurveda#practice" },
  { img: "pillar-nature", title: "Nature", line: "Forest bathing and agroforestry", href: "/the-resort#forest" },
] as const;

const QUOTES = [
  {
    text: "Zen Resort isn't just a destination — it's a transformational experience. I've never experienced this level of care anywhere else in the world.",
    name: "Laurie H.",
    from: "Canada, AYUR5 Awakening retreat",
  },
  {
    text: "I came for scuba diving, and it turned into one of the best experiences of my life. Diving with yoga and pranayama is something every diver should experience.",
    name: "Clo.",
    from: "France, Zen Harmony Diving",
  },
  {
    text: "If you want to be in paradise but still feel like home, this is the place for you.",
    name: "Purnima M.",
    from: "Nepal, AYUR7 Purification",
  },
];

export default function Home() {
  return (
    <>
      {/* 1. Ripple slideshow hero */}
      <section className="frame h-[88svh] bg-green" aria-label="Welcome">
        <RippleSlideshow
          slides={SLIDES}
          title={<Words as="h1" className="display" text="A holistic wellness & nature resort in North Bali" />}
          actions={
            <div className="btns">
              <Btn href={booking()} variant="light">Book a retreat</Btn>
              <Btn href="/wellness-retreats" variant="line-light">Explore retreats</Btn>
            </div>
          }
        />
      </section>

      {/* 2. Founder invitation: portrait + statement + photo strip */}
      <section className="frame bg-ivory" aria-label="Founder's invitation">
        <div className="seams grid h-full lg:grid-cols-12">
          <Ripple className="h-[110vw] sm:h-[80vw] lg:col-span-5 lg:h-auto" origin="50% 30%">
            <Img name="founder" alt="Dr Mahendra Shah, founder of Zen Resort Bali" position="50% 22%" />
          </Ripple>
          <div className="seams grid min-h-0 lg:col-span-7 lg:grid-rows-[minmax(0,1fr)_auto]">
            <div className="panel relative">
              <Rings className="right-[-90px] top-[-90px] h-[300px] w-[300px]" />
              <Words text="An invitation to live sustainably" />
              <Fade className="flex max-w-[620px] flex-col gap-4">
                <p className="lead">
                  “I invite you to step away from the noise and into the quiet rhythm of our sanctuary in North Bali.
                  The world can only become sustainable when we first learn to live sustainably within ourselves.”
                </p>
                <p className="meta">Dr Mahendra Shah, founder</p>
              </Fade>
              <div className="btns">
                <Btn href="/about">The essence of Zen</Btn>
                <Btn href="/about#vision" variant="ghost">Founder’s vision</Btn>
              </div>
            </div>
            <div className="seams grid h-[34vw] grid-cols-3 lg:h-[clamp(150px,24vh,230px)]">
              <div className="fill zoom-wrap"><Img name="forest-light" tile alt="Sunlight through the Zen forest" /></div>
              <div className="fill zoom-wrap"><Img name="meditation-fountain" tile alt="Meditation beside the spring fountain" /></div>
              <div className="fill zoom-wrap"><Img name="sea-sunset" tile alt="Sunset over the Bali Sea" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Philosophy band: slow full-bleed still */}
      <section className="frame h-[80svh]" aria-label="Our philosophy">
        <Ripple className="absolute inset-0 shade-left" origin="20% 60%">
          <Img name="founder-sunset" tall alt="The sun setting behind the Zen temple roof" position="50% 60%" />
        </Ripple>
        <div className="panel on-dark relative z-10 h-full max-w-[640px]">
          <Words text="Our philosophy" />
          <Fade>
            <p className="lead">
              Life at Zen follows a natural daily rhythm. Shared practice, quiet routine and time outdoors, a way of
              living that stays with you long after you return home.
            </p>
          </Fade>
          <div className="btns">
            <Btn href="/about#philosophy" variant="light">Explore Zen living</Btn>
          </div>
        </div>
      </section>

      {/* 4. Retreats: healer photo + retreat ledger */}
      <section className="frame bg-green on-dark" aria-label="Wellness retreats">
        <div className="seams grid h-full lg:grid-cols-12">
          <Ripple className="h-[75vw] lg:col-span-6 lg:h-auto" origin="30% 50%">
            <Img name="healer" alt="A Balinese healer blessing a guest" position="30% 50%" />
          </Ripple>
          <div className="panel relative lg:col-span-6">
            <Rings className="bottom-[-120px] right-[-120px] h-[360px] w-[360px]" />
            <Words text="Personalised wellness for transformational living" />
            <Fade>
              <p className="lead max-w-[560px]">Every programme is tailored to you by our resident Ayurvedic team.</p>
            </Fade>
            <Fade as="ul" className="m-0 list-none p-0">
              {RETREATS.map((r) => (
                <li key={r.name} className="rule">
                  <Link href="/wellness-retreats#programmes" className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 py-[clamp(8px,1.1vh,13px)]">
                    <span className="h3 font-normal transition-transform duration-500 group-hover:translate-x-1.5">{r.name}</span>
                    <span className="meta text-right">{r.price}</span>
                    <span className="meta col-span-2">{r.detail}, {r.extra}</span>
                  </Link>
                </li>
              ))}
            </Fade>
            <div className="btns">
              <Btn href="/wellness-retreats" variant="light">Explore our retreats</Btn>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Core pillars: four tall tiles */}
      <section className="frame bg-ivory" aria-label="Core pillars">
        <div className="seams grid h-full grid-rows-[auto_minmax(0,1fr)]">
          <div className="wrap flex flex-wrap items-end justify-between gap-4 pt-[clamp(20px,3vw,40px)] pb-[clamp(16px,2vw,28px)]">
            <Words text="Our core pillars" />
            <p className="lead max-w-[440px]">The practices at the heart of every stay.</p>
          </div>
          <div className="seams grid min-h-0 grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p, i) => (
              <Link key={p.title} href={p.href} className="group fill shade block h-[70vw] lg:h-auto">
                <Ripple className="absolute inset-0" origin="50% 100%" delay={i * 0.12}>
                  <div className="zoom-wrap h-full">
                    <Img name={p.img} alt={p.title} />
                  </div>
                </Ripple>
                <div className="on-dark absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1.5 p-[clamp(16px,1.8vw,28px)]">
                  <h3 className="h3">{p.title}</h3>
                  <p className="meta opacity-90">{p.line}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Ayurveda: dosha trio + stacked photos */}
      <section className="frame bg-cream" aria-label="Ayurveda">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel lg:col-span-6">
            <Words text="The science of life, in the heart of Bali" />
            <Fade>
              <p className="lead max-w-[560px]">
                India’s five-thousand-year-old science of living, placed in the gentle hands of Balinese healers.
              </p>
            </Fade>
            <Fade className="seams grid grid-cols-3">
              {[
                ["Vata", "Movement"],
                ["Pitta", "Transformation"],
                ["Kapha", "Structure"],
              ].map(([d, m]) => (
                <div key={d} className="bg-ivory p-[clamp(12px,1.4vw,20px)]">
                  <p className="h3">{d}</p>
                  <p className="meta">{m}</p>
                </div>
              ))}
            </Fade>
            <div className="btns">
              <Btn href="/ayurveda">Ayurveda at Zen</Btn>
              <Btn href="/ayurveda#treatments" variant="ghost">Spa treatments</Btn>
            </div>
          </div>
          <div className="seams grid h-[120vw] grid-rows-[minmax(0,3fr)_minmax(0,2fr)] lg:col-span-6 lg:h-auto">
            <Ripple origin="50% 0%">
              <Img name="temple-gate" alt="The Zen family temple gate" />
            </Ripple>
            <div className="seams grid min-h-0 grid-cols-2">
              <Ripple origin="0% 50%" delay={0.15}><Img name="spice-bowls" tile alt="Ayurvedic herbs and spices" /></Ripple>
              <Ripple origin="100% 50%" delay={0.3}><Img name="four-hand" tile alt="Four-hand Ayurvedic massage" /></Ripple>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Harmony diving: scroll-scrubbed porthole */}
      <section className="frame h-[85svh] bg-green" aria-label="Harmony diving">
        <Porthole>
          <Img name="dive-wreck" tall alt="A diver above the coral-covered wreck" />
          <div className="absolute inset-0 bg-[rgb(13_24_18/0.45)]" />
        </Porthole>
        <div className="panel on-dark relative z-10 mx-auto h-full max-w-[760px] items-center text-center">
          <Words text="Where breath meets ocean" />
          <Fade>
            <p className="lead">
              Zen Harmony Diving joins Ayurveda, yoga and the rhythm of breath with the freedom of the sea.
            </p>
          </Fade>
          <div className="btns justify-center">
            <Btn href="/harmony-diving" variant="light">Harmony diving</Btn>
          </div>
        </div>
      </section>

      {/* 8. Sanctuary: bento mosaic */}
      <section className="frame bg-ivory" aria-label="The sanctuary">
        <div className="seams grid h-full grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          <Ripple className="col-span-2 h-[64vw] lg:row-span-2 lg:h-auto" origin="0% 0%">
            <Img name="pool" alt="The infinity pool among the palms" />
          </Ripple>
          <Ripple className="h-[46vw] lg:h-auto" origin="100% 0%" delay={0.1}>
            <Img name="villa-view" alt="A villa opening onto the garden" />
          </Ripple>
          <Ripple className="h-[46vw] lg:h-auto" origin="100% 100%" delay={0.2}>
            <Img name="resort-garden" alt="Morning light in the resort gardens" />
          </Ripple>
          <div className="panel col-span-2 relative bg-green on-dark">
            <Rings className="right-[-70px] top-[-70px] h-[260px] w-[260px]" />
            <Words text="A nature haven in North Bali" />
            <Fade>
              <p className="copy max-w-[520px]">
                A quiet hillside in Ume Anyar: Balinese architecture, an ancient forest, natural spring water and
                private villas in harmony.
              </p>
            </Fade>
            <div className="btns">
              <Btn href="/the-resort" variant="light">The resort</Btn>
              <Btn href="/the-resort#villas" variant="line-light">Our villas</Btn>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Community & sustainability */}
      <section className="frame bg-cream" aria-label="Community">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="seams grid min-h-0 lg:col-span-5 lg:grid-rows-[minmax(0,1fr)_auto]">
            <div className="panel">
              <Words text="Honouring our roots, building our future" />
              <Fade>
                <p className="copy max-w-[520px]">
                  Local employment, youth mentorship, an untouched forest and a plastic-free sanctuary. When you stay
                  at Zen, your presence helps sustain both the village and the land.
                </p>
              </Fade>
              <div className="btns">
                <Btn href="/about#impact">Our impact</Btn>
                <Btn href="/about#impact" variant="ghost">Sustainability</Btn>
              </div>
            </div>
            <div className="seams grid h-[44vw] grid-cols-2 lg:h-[clamp(150px,26vh,240px)]">
              <div className="fill zoom-wrap"><Img name="rice-farmers" tile alt="Harvesting the organic rice fields" /></div>
              <div className="fill zoom-wrap"><Img name="cacao-hands" tile alt="Fresh cacao from the Zen forest" /></div>
            </div>
          </div>
          <Ripple className="h-[70vw] lg:col-span-7 lg:h-auto" origin="100% 50%">
            <Img name="community" alt="A villager in a conical hat walking through tall grass" />
          </Ripple>
        </div>
      </section>

      {/* 10. Guest stories (last section, sized with the footer) */}
      <section className="frame frame--last bg-ivory" aria-label="Guest stories">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel relative lg:col-span-8">
            <QuoteRotator quotes={QUOTES} />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <p className="meta">Two decades of care and more than 850 five-star reviews.</p>
              <div className="btns">
                <Btn href="/guest-stories">Guest stories</Btn>
                <Btn href={REVIEWS.google} variant="ghost">Google reviews</Btn>
              </div>
            </div>
          </div>
          <Ripple className="hidden lg:col-span-4 lg:block" origin="50% 50%">
            <Img name="namaste" alt="A Zen team member greeting guests" position="50% 30%" />
          </Ripple>
        </div>
      </section>
    </>
  );
}
