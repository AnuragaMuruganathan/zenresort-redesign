import type { Metadata } from "next";
import Img from "@/components/Img";
import { Fade, Ripple, Words } from "@/components/motion";
import { Accordion, ContactForm } from "@/components/interactive";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & travel",
  description: "Contact Zen Resort Bali and plan your journey to Ume Anyar, North Bali, with our private chauffeur service.",
};

const FAQ = [
  { q: "Do I need to organise my own taxi?", a: "We recommend our private resort transfer. For all-inclusive retreats, airport transfers are already included." },
  { q: "What if my flight lands late at night?", a: "Our chauffeurs work 24/7. For very late arrivals we suggest a hotel near the airport and a pick-up the next morning." },
  { q: "Can I stop along the way?", a: "Absolutely. Your chauffeur will happily pause for coffee, a meal or a scenic viewpoint." },
  { q: "What should I wear for the drive?", a: "Loose, comfortable layers: it gets cooler as you cross the central highlands." },
  { q: "What if my plans change?", a: `Message us on WhatsApp (${CONTACT.phone}) or email ${CONTACT.email}, ideally 24 hours ahead.` },
];

export default function Contact() {
  return (
    <>
      {/* 1. Contact */}
      <section className="frame bg-ivory" aria-label="Connect with us">
        <div className="seams grid h-full lg:grid-cols-12">
          <div className="panel lg:col-span-4">
            <Words as="h1" className="display !text-[clamp(40px,4.4vw,72px)]" text="Connect with us" />
            <Fade>
              <p className="copy">
                Ask about a retreat, compare programmes or plan a group stay. Diving and freediving retreats are arranged
                by enquiry.
              </p>
            </Fade>
            <Fade as="ul" className="m-0 list-none p-0 text-[16px]">
              <li className="rule lg:py-2.5"><a className="tlink tap" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li className="rule lg:py-2.5"><a className="tlink tap" href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
              <li className="rule lg:py-2.5"><a className="tlink tap" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
              <li className="rule py-2.5 meta">{CONTACT.address.join(", ")}</li>
            </Fade>
          </div>
          <div className="panel bg-cream lg:col-span-4">
            <h2 className="h3">Send us a message</h2>
            <ContactForm />
          </div>
          <Ripple className="h-[70vw] lg:col-span-4 lg:h-auto" origin="100% 50%">
            <Img name="contact-window" alt="A carved Balinese window opening onto the garden" priority />
          </Ripple>
        </div>
      </section>

      {/* 2. Travel (last) */}
      <section id="travel" className="frame frame--last bg-green on-dark" aria-label="Travelling to Zen">
        <div className="seams grid h-full lg:grid-cols-12">
          <Ripple className="hidden lg:col-span-3 lg:block" origin="0% 50%">
            <Img name="travel" alt="The road through the central highlands to North Bali" />
          </Ripple>
          <div className="panel lg:col-span-4">
            <Words text="Travelling to Zen" />
            <Fade as="ul" className="m-0 list-none p-0">
              {[
                "Around 3 to 3.5 hours from Ngurah Rai airport (DPS)",
                "Private chauffeur waiting in arrivals with a Zen sign",
                "2 hours north of Ubud, 20 minutes from Lovina",
              ].map((t) => (
                <li key={t} className="rule py-2 text-[16px]">{t}</li>
              ))}
            </Fade>
          </div>
          <div className="panel bg-green-2 lg:col-span-5">
            <Accordion items={FAQ} />
          </div>
        </div>
      </section>
    </>
  );
}
