import type { Metadata } from "next";
import Img from "@/components/Img";
import { Btn, Rings } from "@/components/ui";
import { Fade, Ripple, Words } from "@/components/motion";
import { ExpandingPanels, TeamSwitcher, type Panel, type Person } from "@/components/interactive";

export const metadata: Metadata = {
  title: "About",
  description: "The essence of Zen: our founder's vision, Zen living, our team and our commitment to North Bali.",
};

const LIVING = [
  { img: "spices", title: "Nourishing the body", text: "Authentic Ayurveda, pranayama, yoga and organic farm-to-table meals." },
  { img: "procession", title: "Nurturing the spirit", text: "Daily meditation, heartfelt hospitality and time in Balinese culture." },
  { img: "meditation-bw", title: "Healing the heart", text: "Space for emotional release, gratitude and quiet reflection." },
  { img: "forest-path", title: "Connecting with nature", text: "Forest therapy and the calm of peaceful natural surroundings." },
] as const;

const HARMONY: Panel[] = [
  {
    title: "Physical",
    sub: "The vessel: restoring vitality, recovery and resilience",
    img: "foot-massage",
    alt: "Ayurvedic foot massage",
    items: ["Ayurveda", "Farm-to-table cuisine", "Yoga, pranayama & meditation"],
  },
  {
    title: "Emotional",
    sub: "The spirit: releasing tension and cultivating resilience",
    img: "ceremony-blessing",
    alt: "A Balinese blessing ceremony",
    items: ["Compassion", "Chakra-balancing therapy", "Meditation"],
  },
  {
    title: "Environmental",
    sub: "The connection: harmony with nature to sustain wellbeing",
    img: "forest-worker",
    alt: "Tending the Zen forest",
    items: ["Forest therapy", "Balinese sacred ceremonies", "Forest yoga"],
  },
];

const TEAM: Person[] = [
  {
    name: "Ni Luh Budiani",
    role: "Resort manager",
    img: "team-budiani",
    bio: "Leading Zen with professional rigour and compassion since 2009, Budiani is also a conservationist who shares her knowledge of local flora and traditions with guests.",
  },
  {
    name: "Putu Surya Artha",
    role: "Guest relations manager",
    img: "team-surya",
    bio: "Central to the Zen experience for over a decade, Surya guides forest tours and makes every stay seamless and personal.",
  },
  {
    name: "Dr Vinayak",
    role: "Resident Ayurvedic consultant & yoga instructor",
    img: "team-vinayak",
    bio: "A classically trained Ayurvedic physician from Kerala, with clinical expertise in diagnostics, metabolic health and pulse diagnosis.",
  },
  {
    name: "Ni Luh Susilawati",
    role: "Senior yoga instructor & spa lead",
    img: "team-iluh",
    bio: "With nearly two decades at Zen, Iluh teaches Hatha, Ashtanga and Vinyasa, with a gift for pranayama, meditation and Yoga Nidra.",
  },
  {
    name: "Nikadek Ardani",
    role: "Senior therapist & Reiki master",
    img: "team-ardani",
    bio: "Over 20 years of therapeutic bodywork at Zen, focused on emotional release and energetic alignment.",
  },
  {
    name: "Made Suradnya",
    role: "Chef de cuisine",
    img: "team-made",
    bio: "Three decades of culinary experience, from Balinese and Indonesian flavours to international classics, cooked for wellness.",
  },
];

export default function About() {
  return (
    <>
      {/* 1. Hero: text + three-photo collage */}
      <section className="frame bg-ivory" aria-label="The essence of Zen">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel relative lg:col-span-5">
            <Rings className="bottom-[-110px] left-[-110px] h-[320px] w-[320px]" />
            <Words as="h1" className="display" text="The essence of Zen" />
            <Fade className="flex flex-col gap-3">
              <p className="lead">Change begins not with effort, but with space: to slow down, listen inward and return to yourself.</p>
              <p className="copy">Ayurveda, long days in nature and the warmth of Balinese hospitality, a culture rooted in compassion.</p>
            </Fade>
            <div className="btns">
              <Btn href="/wellness-retreats">Our retreats</Btn>
              <Btn href="#team" variant="ghost">Meet the team</Btn>
            </div>
          </div>
          <div className="seams grid h-[110vw] grid-cols-2 grid-rows-2 lg:col-span-7 lg:h-auto">
            <Ripple className="row-span-2" origin="50% 50%">
              <Img name="about-hero" alt="A guest among tall tropical leaves" priority />
            </Ripple>
            <Ripple origin="100% 0%" delay={0.15}>
              <Img name="about-forest-woman" tile alt="A forest path to the temple" />
            </Ripple>
            <Ripple origin="100% 100%" delay={0.3}>
              <Img name="pyramid" alt="Meditation pyramid in the yoga hall" />
            </Ripple>
          </div>
        </div>
      </section>

      {/* 2. Founder's vision: portrait, story, archive */}
      <section id="vision" className="frame bg-green on-dark" aria-label="Founder's vision">
        <div className="seams grid h-full lg:grid-cols-12">
          <Ripple className="h-[95vw] lg:col-span-4 lg:h-auto" origin="50% 40%">
            <Img name="founder-casual" alt="Dr Mahendra Shah" position="40% 30%" />
          </Ripple>
          <div className="panel relative lg:col-span-5">
            <Words text="A sanctuary for sustainable living" />
            <Fade className="flex flex-col gap-3">
              <p className="lead">
                After a career at the United Nations shaping development policy, Dr Mahendra Shah saw that sustainability
                has to be awakened within each of us.
              </p>
              <p className="copy">From that one idea, born on a beach in South Bali, the whole philosophy of Zen took shape.</p>
            </Fade>
            <Fade as="ul" className="m-0 list-none p-0">
              {["Born and raised in Nairobi, Kenya", "PhD in Control Systems, University of Cambridge", "Joined the United Nations in 1984"].map((t) => (
                <li key={t} className="rule py-2.5 text-[16px]">{t}</li>
              ))}
            </Fade>
          </div>
          <div className="seams grid h-[60vw] grid-cols-3 lg:col-span-3 lg:h-auto lg:grid-cols-1 lg:grid-rows-3">
            <div className="fill"><Img name="archive-graduation" tile alt="Dr Shah at his Cambridge graduation" /></div>
            <div className="fill"><Img name="archive-field" tile alt="Dr Shah during field work" /></div>
            <div className="fill"><Img name="archive-horse" tile alt="Dr Shah on horseback in his early years" position="50% 25%" /></div>
          </div>
        </div>
      </section>

      {/* 3. Zen living: 2x2 split cells */}
      <section id="philosophy" className="frame bg-cream" aria-label="Zen living">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel lg:col-span-4">
            <Words text="Zen living" />
            <Fade className="flex flex-col gap-3">
              <p className="lead">Wellness is the practice of being in harmony with yourself, with nature and with community.</p>
              <p className="copy">Every part of your stay works together as one gentle daily rhythm you can carry home.</p>
            </Fade>
          </div>
          <div className="seams grid lg:col-span-8 lg:grid-cols-2 lg:grid-rows-2">
            {LIVING.map((l, i) => (
              <div key={l.title} className="seams grid min-h-0 grid-cols-2 bg-ivory">
                <Ripple className="h-[44vw] lg:h-auto" origin={i % 2 ? "100% 50%" : "0% 50%"} delay={i * 0.1}>
                  <Img name={l.img} portrait alt={l.title} />
                </Ripple>
                <div className="flex flex-col justify-center gap-2 p-[clamp(14px,1.6vw,24px)]">
                  <h3 className="h3">{l.title}</h3>
                  <p className="meta">{l.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Philosophy of harmony: expanding panels */}
      <section className="frame bg-ivory" aria-label="A philosophy of harmony">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel lg:col-span-3">
            <Words text="A philosophy of harmony" />
            <Fade>
              <p className="copy">True restoration is integrated: the physical, the emotional and the environmental, nurtured together.</p>
            </Fade>
          </div>
          <div className="min-h-0 lg:col-span-9">
            <ExpandingPanels panels={HARMONY} />
          </div>
        </div>
      </section>

      {/* 5. Team */}
      <section id="team" className="frame bg-cream" aria-label="Meet our team">
        <TeamSwitcher people={TEAM} heading={<Words text="The heart of Zen is its people" />} />
      </section>

      {/* 6. Impact (last) */}
      <section id="impact" className="frame frame--last bg-green on-dark" aria-label="Our impact">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel relative lg:col-span-6">
            <Rings className="right-[-80px] top-[-80px] h-[260px] w-[260px]" />
            <Words text="Regenerative tourism, both ways" />
            <Fade as="ul" className="m-0 grid list-none gap-x-6 p-0 sm:grid-cols-2">
              {[
                "Staff almost entirely from our neighbouring village, Ume Anyar",
                "60 local youth interns trained in wellness and hospitality each year",
                "An ancient forest left untouched, spring water and harvested rain",
                "No single-use plastic; amenities and incense made on site",
              ].map((t) => (
                <li key={t} className="rule py-2 text-[16px]">{t}</li>
              ))}
            </Fade>
            <div className="btns">
              <Btn href="/the-resort#apothecary" variant="light">Zen Apothecary</Btn>
              <Btn href="/the-resort#forest" variant="line-light">Our forest</Btn>
            </div>
          </div>
          <div className="seams grid h-[60vw] grid-cols-2 lg:col-span-6 lg:h-auto">
            <Ripple origin="0% 100%"><Img name="farmer" alt="A rice farmer at harvest" /></Ripple>
            <Ripple origin="100% 100%" delay={0.15}><Img name="cacao-pods" alt="Cacao growing in the Zen forest" /></Ripple>
          </div>
        </div>
      </section>
    </>
  );
}
