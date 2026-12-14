/** Single source of truth for the executive coaching site: contact, links and prices. */

export const site = {
  name: "SoulSort",
  url: (process.env.NEXT_PUBLIC_APP_URL || "https://soulsortai.com").trim().replace(/\/+$/, ""),
  founder: "Sonja Sefrin",
  role: "Founder & CEO of SoulSort",
  tagline: "Executive coaching and team workshops on corporate power dynamics.",
  email: "sielupractice@gmail.com",
  city: "Amsterdam",
  postalCode: "1057 CZ",
  kvk: "42049281",
  vat: "NL005455917B63",
  // Free 30-minute fit check; paid package sessions use bookingUrl.
  introBookingUrl: "https://cal.com/sonja-sefrin/30-min-intro-meeting",
  bookingUrl: "https://cal.com/sonja-sefrin/counselling-session",
  essayUrl: "https://substack.com/home/post/p-225383321",
} as const;

/** Prices are quoted excluding 21% VAT, as is usual for business clients. */
export const coaching = {
  sessions: 6,
  pricePerSession: 249,
  minutes: 50,
} as const;

export const workshop = {
  minutes: 90,
  maxParticipants: 12,
  priceFrom: 1250,
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/workshops", label: "Workshops" },
  { href: "/executive-coaching", label: "Executive Coaching" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const euro = (amount: number) => `€${amount.toLocaleString("en-GB")}`;

export const mailto = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
