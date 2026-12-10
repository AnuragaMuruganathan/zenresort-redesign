import type { Metadata } from "next";
import Img from "@/components/Img";
import { Btn, Rings } from "@/components/ui";
import { Fade, Ripple, Words } from "@/components/motion";
import { HoverList, VillaSwitcher, type Villa } from "@/components/interactive";
import { booking } from "@/lib/site";

export const metadata: Metadata = {
  title: "The resort",
  description: "Private villas, Maitri farm-to-table cuisine, an ancient forest, spring pools and the Zen Apothecary in North Bali.",
};

const VILLAS: Villa[] = [
  {
    name: "Sunrise",
    text: "Authentic Balinese character, placed to catch the first light of dawn over the gardens.",
    specs: [
      ["Size", "40 m² with a 9.5 m² terrace"],
      ["Sleep", "King or twin bed with canopy netting"],
      ["Bathing", "Open-air courtyard shower, spring and rainwater"],
      ["View", "Pool and resort gardens"],
      ["Guests", "1 to 2"],
    ],
    imgs: ["villa-sunrise-1", "villa-sunrise-2", "villa-sunrise-3", "villa-sunrise-4"],
    book: booking(),
  },
  {
    name: "Sunset",
    text: "Rich natural wood, a generous layout and a soaking tub under the open sky as the day fades.",
    specs: [
      ["Size", "50 m² with a 15 m² lounge balcony"],
      ["Sleep", "King or twin bed with canopy netting"],
      ["Bathing", "Open-air bathroom with shower and soaking tub"],
      ["View", "Sunset and resort gardens"],
      ["Outdoor", "Private balcony with daybed"],
    ],
    imgs: ["villa-sunset-1", "villa-sunset-2", "villa-sunset-3", "villa-sunset-4"],
    book: booking(),
  },
  {
    name: "Premium",
    text: "Our most private villas: a modern, airy interior with a plunge pool on a private garden deck.",
    specs: [
      ["Size", "60 m² with a 15 m² garden deck"],
      ["Sleep", "Spacious king or twin bed"],
      ["Bathing", "Enclosed bathroom with wide windows"],
      ["Pool", "Private plunge pool set into the deck"],
      ["View", "Elevated views across to the ocean"],
    ],
    imgs: ["villa-premium-1", "villa-premium-2", "villa-premium-3", "villa-premium-4"],
    book: booking(),
  },
];

const FOREST = [
  { title: "The Shinrin-Yoku forest", text: "An ancient forest left untouched, for slow walks with every sense.", img: "forest-trail", alt: "A trail through the Shinrin-Yoku forest" },
  { title: "Forest & spring pools", text: "Holy spring water feeds pools you can bathe and rest in.", img: "spring-ritual", alt: "A ritual at the forest spring pool" },
  { title: "Herbal garden & moringa farm", text: "Ginger, turmeric, aloe and gotu kola for your meals and treatments.", img: "herb-garden", alt: "The herbal garden" },
  { title: "Farm-to-table harvest", text: "Moringa, cacao, papaya and dragon fruit, picked fresh daily.", img: "cacao-pods", alt: "Cacao pods on the tree" },
  { title: "A space for stillness", text: "Shaded corners beneath ancient trees to release and find clarity.", img: "forest-canopy", alt: "The forest canopy at Zen" },
] as const;

export default function Resort() {
  return (
    <>
      {/* 1. Hero: full photo with a forest-green band */}
      <section className="frame bg-green" aria-label="The resort">
        <div className="grid h-full grid-rows-[minmax(0,1fr)_auto]">
          <Ripple className="h-[70vw] lg:h-auto" origin="50% 100%">
            <Img name="resort-garden" alt="The resort gardens in morning light" priority />
          </Ripple>
          <div className="on-dark wrap grid items-center gap-x-10 gap-y-4 py-[clamp(20px,3vw,40px)] lg:grid-cols-12">
            <Words as="h1" className="display lg:col-span-5" text="The resort" />
            <Fade className="lg:col-span-4">
              <p className="lead">A quiet hillside in Ume Anyar with views of the Bali Sea, rice terraces and forested hills.</p>
            </Fade>
            <div className="btns lg:col-span-3 lg:justify-end">
              <Btn href="#villas" variant="light">Our villas</Btn>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Villas */}
      <section id="villas" className="frame bg-ivory" aria-label="Our villas">
        <VillaSwitcher villas={VILLAS} heading={<Words text="A sanctuary for rest" />} />
      </section>

      {/* 3. Maitri cuisine: triptych + text row */}
      <section id="cuisine" className="frame bg-cream" aria-label="Zen cuisine">
        <div className="seams grid h-full lg:grid-rows-[minmax(0,1fr)_auto]">
          <div className="seams grid h-[90vw] min-h-0 grid-cols-3 lg:h-auto">
            <Ripple origin="0% 50%"><Img name="plated" alt="A plated dish from Maitri" /></Ripple>
            <Ripple origin="50% 50%" delay={0.12}><Img name="moringa-soup" alt="Moringa soup in a leaf bowl" /></Ripple>
            <Ripple origin="100% 50%" delay={0.24}><Img name="table-pool" alt="Lunch set beside the pool" /></Ripple>
          </div>
          <div className="wrap grid items-center gap-x-10 gap-y-4 py-[clamp(18px,2.6vw,36px)] lg:grid-cols-12">
            <Words className="h2 lg:col-span-4" text="Maitri: Zen cuisine" />
            <Fade className="lg:col-span-5">
              <p className="copy">
                Chef Made and his team cook Balinese, Indian and European dishes from our organic farm, matched to your
                constitution. Mostly vegetarian, with fish or chicken at every meal.
              </p>
            </Fade>
            <Fade className="flex flex-wrap gap-2 lg:col-span-3 lg:justify-end">
              {["Breakfast 8:00", "Lunch 12:30", "Dinner 7:30"].map((m) => (
                <span key={m} className="chip">{m}</span>
              ))}
            </Fade>
          </div>
        </div>
      </section>

      {/* 4. Forest & agroforestry */}
      <section id="forest" className="frame bg-green on-dark" aria-label="Forest bathing and agroforestry">
        <HoverList items={[...FOREST]} heading={<Words text="Forest bathing & agroforestry" />} imageSide="left" />
      </section>

      {/* 5. Facilities bento */}
      <section id="facilities" className="frame bg-ivory" aria-label="Facilities and spaces">
        <div className="seams grid h-full grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          <div className="panel relative col-span-2 bg-green on-dark lg:col-span-1">
            <Rings className="bottom-[-80px] right-[-80px] h-[220px] w-[220px]" />
            <Words text="Facilities & spaces" />
          </div>
          {(
            [
              ["Wellness", "Amaris Ayurvedic Spa, fitness centre, two yoga pavilions and a rooftop shala.", "spa-terrace", "An offering at the spa shrine", "lg:col-start-2 lg:row-start-1"],
              ["Leisure", "Infinity pool, treehouse and a path to the North Bali coastline.", "pool", "The infinity pool among the palms", "lg:col-start-3 lg:row-start-1"],
              ["Connection", "Maitri restaurant, co-working room, library, workshop room and Ganesha Gallery.", "maitri-team", "The chef cooking in the Maitri kitchen", "lg:col-start-2 lg:row-start-2"],
              ["Stillness", "Nirvanum meditation sanctuary, Shinrin-Yoku forest, herbal garden and moringa farm.", "garden-path", "Walking through the herbal garden", "lg:col-start-3 lg:row-start-2"],
            ] as const
          ).map(([t, d, img, alt, pos], i) => (
            <div key={t} className={`fill shade h-[60vw] lg:h-auto ${pos}`}>
              <Ripple className="absolute inset-0" origin={i % 2 ? "100% 100%" : "0% 100%"} delay={i * 0.08}>
                <Img name={img} alt={alt} portrait />
              </Ripple>
              <div className="on-dark absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1 p-[clamp(16px,1.8vw,28px)]">
                <h3 className="h3">{t}</h3>
                <p className="meta">{d}</p>
              </div>
            </div>
          ))}
          <Ripple className="col-span-2 h-[60vw] lg:col-span-1 lg:col-start-4 lg:row-span-2 lg:row-start-1 lg:h-auto" origin="50% 0%">
            <Img name="pavilion" alt="The open-air yoga pavilion" />
          </Ripple>
          <Ripple className="col-span-2 h-[60vw] lg:col-span-1 lg:col-start-1 lg:row-start-2 lg:h-auto" origin="0% 100%">
            <Img name="yoga-rooftop" alt="The rooftop yoga shala" />
          </Ripple>
        </div>
      </section>

      {/* 6. Apothecary (last) */}
      <section id="apothecary" className="frame frame--last bg-cream" aria-label="The Zen Apothecary">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel lg:col-span-5">
            <Words text="The Zen Apothecary" />
            <Fade>
              <p className="copy">Plant-based remedies and spa amenities blended on site, from our own moringa, cacao and hand-rolled incense.</p>
            </Fade>
            <Fade className="flex flex-wrap gap-2">
              {["Moringa", "Raw cacao", "Sacred incense", "Herbal teas", "Spa amenities"].map((c) => (
                <span key={c} className="chip">{c}</span>
              ))}
            </Fade>
          </div>
          <div className="seams grid h-[60vw] grid-cols-3 lg:col-span-7 lg:h-auto">
            <Ripple origin="0% 100%"><Img name="incense" alt="Hand-rolled incense on a banana leaf" /></Ripple>
            <Ripple origin="50% 100%" delay={0.12}><Img name="oil-press" alt="Pressing botanical oil" /></Ripple>
            <Ripple origin="100% 100%" delay={0.24}><Img name="herbal-tea" alt="Zen herbal tea" /></Ripple>
          </div>
        </div>
      </section>
    </>
  );
}
