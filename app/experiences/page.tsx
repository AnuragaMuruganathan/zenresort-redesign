import type { Metadata } from "next";
import Img from "@/components/Img";
import { Btn, Rings } from "@/components/ui";
import { Fade, Ripple, Words } from "@/components/motion";
import { HoverList } from "@/components/interactive";

export const metadata: Metadata = {
  title: "Experiences",
  description: "Balinese ceremonies, dolphin sails, waterfalls, turtle conservation, celebrations and hosting your own retreat at Zen.",
};

const RITUALS = [
  { title: "Water purification", text: "Melukat at our forest spring, led by a local priest.", img: "hero-waters", alt: "Guests in a water purification ceremony" },
  { title: "Lunar ceremonies", text: "Rituals at every new and full moon, in rhythm with nature.", img: "hero-traditions", alt: "A priest blessing guests" },
  { title: "Fire ceremony", text: "Agni Hotra: letting go of the past and setting new intentions.", img: "ceremony-blessing", alt: "A fire ceremony blessing" },
  { title: "Sacred offerings", text: "Preparing flower offerings, the daily Balinese act of gratitude.", img: "incense", alt: "Incense and offerings on a banana leaf" },
  { title: "Gratitude flower ceremony", text: "A mindful moment to honour the present.", img: "namaste", alt: "A team member in prayer" },
] as const;

const EXCURSIONS = [
  ["Sunrise dolphin sail", "Wild dolphins at dawn from a traditional boat, observed respectfully."],
  ["Munduk waterfalls", "Highland trekking through rice fields, jungle and spice plantations."],
  ["Banjar hot springs", "Volcanic springs and Bali’s oldest Buddhist temple."],
  ["Sekumpul waterfalls", "Singaraja, the Pura Beji temple and spectacular falls."],
  ["Mount Batur sunrise", "A guided ascent and breakfast above the clouds."],
  ["Menjangan snorkelling", "Coral gardens and crystal water, equipment provided."],
];

export default function Experiences() {
  return (
    <>
      {/* 1. Hero */}
      <section className="frame bg-cream" aria-label="Experiences: discover Bali">
        <div className="seams grid h-full lg:grid-cols-12">
          <Ripple className="h-[75vw] lg:col-span-7 lg:h-auto" origin="0% 50%">
            <Img name="temple-moon" alt="A Balinese temple at night under the moon" priority />
          </Ripple>
          <div className="panel relative lg:col-span-5">
            <Rings className="right-[-100px] top-[-100px] h-[300px] w-[300px]" />
            <Words as="h1" className="display" text="Discover Bali" />
            <Fade>
              <p className="lead">
                Forest ceremonies, sunrise dolphin sails, mountain treks and milestone celebrations. Our team arranges
                everything so you can stay fully present.
              </p>
            </Fade>
            <div className="btns">
              <Btn href="/contact">Plan an experience</Btn>
              <Btn href="#host" variant="ghost">Host a retreat</Btn>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Rituals */}
      <section className="frame bg-green on-dark" aria-label="Sacred and healing rituals">
        <HoverList items={[...RITUALS]} heading={<Words text="Sacred & healing rituals" />} imageSide="right" />
      </section>

      {/* 3. Excursions */}
      <section className="frame bg-ivory" aria-label="Excursions and nature">
        <div className="seams grid h-full lg:grid-cols-12">
          <Ripple className="h-[90vw] lg:col-span-4 lg:h-auto" origin="50% 100%">
            <Img name="boat-sunset" alt="A traditional boat at sunset on the North Bali coast" />
          </Ripple>
          <div className="panel lg:col-span-8">
            <Words text="Excursions & nature" />
            <Fade className="grid gap-x-8 sm:grid-cols-2">
              {EXCURSIONS.map(([t, d]) => (
                <div key={t} className="rule flex flex-col gap-0.5 py-[clamp(9px,1.4vh,15px)]">
                  <h3 className="h3 font-normal">{t}</h3>
                  <p className="meta">{d}</p>
                </div>
              ))}
            </Fade>
          </div>
        </div>
      </section>

      {/* 4. Beach, culture & community: three-column bento */}
      <section className="frame bg-cream" aria-label="Beach, culture and community">
        <div className="seams grid h-full lg:grid-cols-3">
          <div className="fill shade relative h-[120vw] bg-green lg:h-auto">
            <Ripple className="absolute inset-0" origin="50% 100%">
              <Img name="sea-sunset" alt="Dusk over Umeanyar beach" />
            </Ripple>
            <div className="panel on-dark absolute inset-x-0 bottom-0 z-10 !justify-end">
              <Words text="Umeanyar beach & turtles" />
              <Fade>
                <p className="copy">
                  A seven-minute walk to a sunset beach where we support a community-led turtle conservation project. Join a
                  hatchling release or a beach clean-up.
                </p>
              </Fade>
            </div>
          </div>
          <Ripple className="h-[120vw] lg:h-auto" origin="50% 0%" delay={0.15}>
            <Img name="dance" tall alt="Balinese dancers performing" />
          </Ripple>
          <div className="panel">
            <Words text="Arts, culture & community" />
            <Fade as="ul" className="m-0 list-none p-0">
              {[
                ["Cooking masterclasses", "Signature Balinese dishes with local spices."],
                ["Dance & art therapy", "Private dance lessons, poetry and painting."],
                ["Forest exploration", "A guided tour, then seven hectares to roam."],
                ["Conservation days", "Turtles, beach clean-ups and the village kindergarten."],
              ].map(([t, d]) => (
                <li key={t} className="rule flex flex-col py-[clamp(9px,1.5vh,16px)]">
                  <span className="text-[clamp(17px,1.35vw,20px)] font-medium">{t}</span>
                  <span className="meta">{d}</span>
                </li>
              ))}
            </Fade>
          </div>
        </div>
      </section>

      {/* 5. Host your retreat */}
      <section id="host" className="frame bg-ivory" aria-label="Host your retreat">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel lg:col-span-7">
            <Words text="Host your retreat at Zen" />
            <Fade>
              <p className="copy max-w-[620px]">
                We hold the space and manage the details for wellness leaders, healers and educators. Bring 20
                participants and you stay as our guest.
              </p>
            </Fade>
            <Fade>
              <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-6">
                {[
                  ["Capacity", "Intimate groups of up to 20 guests"],
                  ["Practice spaces", "Yoga rooftop, yoga hall, forest pavilion, pool and workshop room"],
                  ["Wellness support", "Spa therapists and resident yoga, pranayama and meditation teachers"],
                  ["Logistics", "Transfers, scheduling and a dedicated guest relations team"],
                ].map(([k, v]) => (
                  <div key={k} className="rule col-span-2 grid grid-cols-subgrid py-[clamp(6px,1vh,10px)]">
                    <dt className="text-[16px] font-medium">{k}</dt>
                    <dd className="meta m-0">{v}</dd>
                  </div>
                ))}
              </dl>
            </Fade>
            <div className="btns">
              <Btn href="/contact">Share your vision</Btn>
            </div>
          </div>
          <div className="seams grid h-[100vw] grid-rows-2 lg:col-span-5 lg:h-auto">
            <Ripple origin="100% 0%"><Img name="group" alt="A retreat group gathered at Zen" /></Ripple>
            <Ripple origin="100% 100%" delay={0.15}><Img name="host-welcome" alt="The Zen team welcoming a group" /></Ripple>
          </div>
        </div>
      </section>

      {/* 6. Celebrations (last) */}
      <section className="frame frame--last bg-green on-dark" aria-label="Milestone celebrations">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="seams grid h-[60vw] grid-cols-2 lg:col-span-6 lg:h-auto">
            <Ripple origin="0% 50%"><Img name="celebration" alt="Guests celebrating with flower garlands" /></Ripple>
            <Ripple origin="100% 50%" delay={0.15}><Img name="night-lights" alt="The resort lit for an evening celebration" /></Ripple>
          </div>
          <div className="panel lg:col-span-6">
            <Words text="Milestone celebrations" />
            <Fade>
              <p className="copy">
                Weddings, honeymoons, birthdays and reunions, with Balinese dance by children from our village. Dinners
                for up to 50, weddings for up to 100.
              </p>
            </Fade>
            <div className="btns">
              <Btn href="/contact" variant="light">Plan your event</Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
