export const BOOKING = "https://app-apac.thebookingbutton.com/properties/dps9141";
export const booking = (campaign?: string) => (campaign ? `${BOOKING}?campaign=${campaign}` : BOOKING);

export const CONTACT = {
  email: "contact@zenresortbali.com",
  phone: "+62 813-3779-3038",
  phoneHref: "tel:+6281337793038",
  whatsapp: "https://wa.me/6281337793038",
  address: ["PO Box 18, Ds. Ume Anyar", "Seririt, Singaraja", "Bali 81153, Indonesia"],
};

export const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/zenresortbali/" },
  { label: "Facebook", href: "https://www.facebook.com/zenresortbali/" },
  { label: "YouTube", href: "https://www.youtube.com/@zenresortbali9469" },
];

export const REVIEWS = {
  google: "https://www.google.com/travel/hotels/entity/CgoIosueuq6Nk9A9EAE/reviews",
  tripadvisor:
    "https://www.tripadvisor.com/Hotel_Review-g1629368-d1082544-Reviews-Zen_Resort_Bali-Seririt_Buleleng_Regency_Bali.html",
};

export const NAV = [
  { href: "/about", label: "About" },
  { href: "/wellness-retreats", label: "Retreats" },
  { href: "/ayurveda", label: "Ayurveda" },
  { href: "/the-resort", label: "The resort" },
  { href: "/harmony-diving", label: "Diving" },
  { href: "/experiences", label: "Experiences" },
  { href: "/guest-stories", label: "Stories" },
  { href: "/contact", label: "Contact" },
];
