import type { Metadata } from "next";
import Img from "@/components/Img";
import { Btn, Rings } from "@/components/ui";
import { Fade, Ripple, Words } from "@/components/motion";
import { TreatmentExplorer } from "@/components/interactive";
import { booking } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ayurveda & Amaris Spa",
  description: "Authentic Ayurveda at Zen: dosha consultation, Amaris Ayurvedic Spa, over 30 treatments, daily yoga and Balinese ceremonies.",
};

const TREATMENTS = [
  ["Abhyangam", "The foundational full-body massage with medicated oils tailored to your body type."],
  ["Avagaha Sweda", "A warm herbal soaking bath, soothing for sore muscles and joints."],
  ["Bashpasweda", "A herbal steam bath that supports natural cleansing and recovery."],
  ["Choornasweda", "Heated linen bundles of herbal powders to relieve muscular tension."],
  ["Greeva Vasti", "Warm medicated oil held on the neck to ease tension."],
  ["Kativasti", "Warm medicated oil held on the lower back for the lumbar region."],
  ["Karna Pooranam", "A gentle ear treatment with warm, purified medicated oil."],
  ["Marma Energy", "Ginger oil compresses and energy-point massage against fatigue."],
  ["Netra Tarpana", "Medicated ghee around the eyes to relieve strain."],
  ["Netradhara", "A cooling stream of herbal extracts for tired eyes."],
  ["Open Chakra Balancing", "Two hours of deep-tissue massage, reflexology and energy work."],
  ["Pada Abhyangam", "Acupressure massage for the lower legs and feet."],
  ["Padaghata", "Massage with the therapist’s feet, supported by a ceiling rope."],
  ["Patrasweda", "Bundles of medicinal leaves and coconut for stiffness."],
  ["Pizhichil", "The “royal” bath of warm oil squeezed over the body."],
  ["Sarvangadhara", "A rhythmic flow of herbal oil or milk over the whole body."],
  ["Njavara Kizhi", "Rice cooked in milk and herbs, applied in linen bundles."],
  ["Shiroabhyangam", "Head, neck and shoulder massage for sound sleep."],
  ["Shirodhara", "A steady stream of warm oil on the forehead that deeply calms."],
  ["Shiropichu", "An oil-soaked cloth on the forehead to quiet the mind."],
  ["Shirovasti", "Warm oils held on the head for deep mental relaxation."],
  ["Snana", "A bathing ritual with water boiled with barks and herbs."],
  ["Sundararya Varddhini", "An Ayurvedic facial with herbal packs and oils."],
  ["Talapotichil", "A cooling herbal paste on the crown for stress relief."],
  ["Udwartana", "A vigorous massage with medicated herbal powders."],
  ["Urovasti", "Medicated oil held on the chest to support emotional release."],
].map(([name, desc]) => ({ name, desc }));

export default function Ayurveda() {
  return (
    <>
      {/* 1. Hero: circular portal from the logo rings */}
      <section className="frame bg-green on-dark" aria-label="Ayurveda at Zen">
        <div className="grid h-full lg:grid-cols-12">
          <div className="panel relative z-10 lg:col-span-6">
            <Words as="h1" className="display" text="Ayurveda at Zen" />
            <Fade>
              <p className="lead max-w-[520px]">
                Ancient wisdom for modern healing: authentic Indian lineages in the gentle hands of Balinese healers.
              </p>
            </Fade>
            <div className="btns">
              <Btn href={booking()} variant="light">Book a retreat</Btn>
              <Btn href="#treatments" variant="line-light">Spa menu</Btn>
            </div>
          </div>
          <div className="relative grid h-[100vw] place-items-center lg:col-span-6 lg:h-auto">
            <svg className="pointer-events-none absolute h-[min(96%,96vw)] w-auto opacity-25" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="49.6" fill="none" stroke="currentColor" strokeWidth="0.25" />
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray="14 4" />
            </svg>
            <Ripple className="aspect-square h-[min(82%,82vw)] w-auto rounded-full" origin="50% 50%">
              <Img name="shrine" alt="Incense rising before a shrine at Amaris Spa" priority />
            </Ripple>
          </div>
        </div>
      </section>

      {/* 2. Doshas + approach */}
      <section className="frame bg-cream" aria-label="Understanding the doshas">
        <div className="seams grid h-full lg:grid-cols-12">
          <Ripple className="h-[70vw] lg:col-span-5 lg:h-auto" origin="0% 50%">
            <Img name="spice-bowls" alt="Ayurvedic herbs in brass bowls" />
          </Ripple>
          <div className="panel lg:col-span-7">
            <Words text="Understanding the doshas" />
            <Fade>
              <p className="copy max-w-[600px]">
                Each of us carries three energies in a balance unique to us. Your resident Ayurvedic doctor reads yours on
                arrival and shapes your care around it.
              </p>
            </Fade>
            <Fade className="seams grid grid-cols-3">
              {[
                ["Vata", "Movement"],
                ["Pitta", "Transformation"],
                ["Kapha", "Structure"],
              ].map(([d, m]) => (
                <div key={d} className="bg-green on-dark p-[clamp(14px,1.6vw,24px)]">
                  <p className="h2 !text-[clamp(24px,2.2vw,36px)]">{d}</p>
                  <p className="meta">{m}</p>
                </div>
              ))}
            </Fade>
            <Fade className="grid gap-x-6 gap-y-3 sm:grid-cols-3">
              {[
                ["An integrated environment", "Clean air, nature, nourishing food and attentive care, together."],
                ["Personalised diagnostics", "A full health evaluation and dosha analysis on arrival."],
                ["Realistic routines", "No extreme regimes: gentle habits you can keep at home."],
              ].map(([t, d]) => (
                <div key={t} className="rule flex flex-col gap-1 pt-3">
                  <h3 className="text-[17px] font-medium">{t}</h3>
                  <p className="meta">{d}</p>
                </div>
              ))}
            </Fade>
          </div>
        </div>
      </section>

      {/* 3. Amaris Spa: text + 2x2 mosaic */}
      <section id="spa" className="frame bg-ivory" aria-label="Amaris Ayurvedic Spa">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel relative lg:col-span-5">
            <Rings className="bottom-[-100px] right-[-100px] h-[300px] w-[300px]" />
            <Words text="Amaris Ayurvedic Spa" />
            <Fade>
              <p className="copy">
                Every stay centres on Amaris, where therapists work intuitively, reading pressure points and giving the
                body exactly what it needs.
              </p>
            </Fade>
            <Fade as="ul" className="m-0 list-none p-0">
              {[
                "More than 30 authentic treatments",
                "A synchronised four-hand signature massage",
                "Reiki, sound healing and Moringa facials",
                "Botanicals harvested at dawn from our gardens",
              ].map((t) => (
                <li key={t} className="rule py-2.5 text-[16px]">{t}</li>
              ))}
            </Fade>
          </div>
          <div className="seams grid h-[100vw] grid-cols-2 grid-rows-2 lg:col-span-7 lg:h-auto">
            <Ripple origin="0% 0%"><Img name="four-hand" alt="Four-hand Ayurvedic massage" /></Ripple>
            <Ripple origin="100% 0%" delay={0.1}><Img name="flower-bath" alt="A traditional flower foot bath" /></Ripple>
            <Ripple origin="0% 100%" delay={0.2}><Img name="energy-healing" alt="Energy healing at Amaris Spa" /></Ripple>
            <Ripple origin="100% 100%" delay={0.3}><Img name="botanicals" alt="Handcrafted botanical oils" /></Ripple>
          </div>
        </div>
      </section>

      {/* 4. Treatment explorer */}
      <section id="treatments" className="frame bg-cream" aria-label="Spa menu">
        <TreatmentExplorer
          items={TREATMENTS}
          heading={<Words text="The Ayurvedic spa menu" />}
          intro={<p className="copy max-w-[560px]">Hover a treatment to read about it. Your Ayurvedic doctor helps you choose the ones best suited to you.</p>}
          img="hero-ayurveda"
          alt="Shirodhara: warm oil poured on the forehead"
        />
      </section>

      {/* 5. Daily practice */}
      <section id="practice" className="frame bg-green on-dark" aria-label="Yoga, pranayama and meditation">
        <div className="seams grid h-full lg:grid-cols-12">
          <Ripple className="h-[70vw] lg:col-span-5 lg:h-auto" origin="50% 50%">
            <Img name="yoga-bw" alt="Meditation under the pyramid in the yoga hall" />
          </Ripple>
          <div className="panel lg:col-span-7">
            <Words text="Yoga, pranayama & meditation" />
            <Fade>
              <p className="copy max-w-[600px]">Three gentle group sessions every day, for every level, at your own pace.</p>
            </Fade>
            <Fade as="ul" className="m-0 list-none p-0">
              {[
                ["06:00", "Zen Chi", "Stretching, pranayama and meditation in the Nirvanum Sanctuary"],
                ["07:00", "Morning yoga", "Alignment and intentional movement on the rooftop"],
                ["17:00", "Evening yoga", "Restorative practice in the yoga hall"],
              ].map(([t, n, d]) => (
                <li key={t} className="rule grid grid-cols-[64px_1fr] gap-x-4 py-[clamp(8px,1.2vh,14px)]">
                  <span className="meta tabular-nums">{t}</span>
                  <span>
                    <span className="h3 block font-normal">{n}</span>
                    <span className="meta">{d}</span>
                  </span>
                </li>
              ))}
            </Fade>
            <Fade className="flex flex-wrap gap-2">
              {["Yoga rooftop", "Yoga hall", "Forest pavilion", "The Zen Tree", "Pyramid meditation"].map((c) => (
                <span key={c} className="chip">{c}</span>
              ))}
            </Fade>
          </div>
        </div>
      </section>

      {/* 6. Ceremonies (last) */}
      <section className="frame frame--last bg-ivory" aria-label="Balinese ceremonies">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel lg:col-span-7">
            <Words text="Authentic Balinese ceremonies" />
            <Fade className="grid gap-x-6 gap-y-3 sm:grid-cols-3">
              {[
                ["Melukat", "Water purification at our temple or forest spring pools."],
                ["Agni Hotra", "A Vedic fire ceremony to release and set new intentions."],
                ["Moon ceremonies", "Blessings at every new and full moon, with the Tri Datu cord."],
              ].map(([t, d]) => (
                <div key={t} className="rule flex flex-col gap-1 pt-3">
                  <h3 className="h3">{t}</h3>
                  <p className="meta">{d}</p>
                </div>
              ))}
            </Fade>
            <div className="btns">
              <Btn href="/experiences">All experiences</Btn>
            </div>
          </div>
          <Ripple className="h-[60vw] lg:col-span-5 lg:h-auto" origin="100% 50%">
            <Img name="ceremony-blessing" alt="A priest leading a Balinese blessing" />
          </Ripple>
        </div>
      </section>
    </>
  );
}
