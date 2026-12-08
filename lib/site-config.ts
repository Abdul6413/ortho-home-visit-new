/**
 * CENTRAL CONFIGURATION — edit this file (and .env.local) to update the whole site.
 * Any value starting with "[" is treated as a placeholder and is shown with a
 * highlighted style and skipped from structured data until you replace it.
 */
const env = process.env;

function resolveSiteUrl(): string {
  if (env.NEXT_PUBLIC_SITE_URL) return env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const isPlaceholder = (v?: string) => !v || v.trim().startsWith("[");
export const real = (v?: string) => (isPlaceholder(v) ? undefined : v);

export const siteConfig = {
  siteUrl: resolveSiteUrl(),
  businessName: env.NEXT_PUBLIC_BUSINESS_NAME || "Fibre Cast & Ortho Home Services",
  shortName: "Fibre Cast Home Services",
  tagline: "Fibre cast plaster, ortho, physiotherapy and nursing care at your home in Delhi NCR",
  description:
    "Fibre cast plaster, fracture care, X-ray review, ortho home services, physiotherapy, nursing staff, GDA staff, catheter and Ryles tube care at home in Delhi, Noida, Greater Noida, Ghaziabad, Gurugram and Faridabad (Delhi NCR). Call or WhatsApp to book.",
  logo: "/images/logo/logo.png",

  // The home care team. No personal name is shown on the public site.
  team: {
    heading: "Our fibre cast & ortho home care team",
    summary:
      "We are a home service team focused on fibre cast plaster and fracture support across Delhi NCR. Each visit starts with listening: how the injury happened, your symptoms and any X-ray or report you already have. You then receive clear guidance on the cast, care at home and the next steps, including when a hospital visit or repeat X-ray is advisable.",
    expertise: [
      "Fibre cast plaster",
      "Fracture care & X-ray review",
      "Hairline & non-displaced fractures",
      "Linear fractures",
      "Slab cast for swelling",
      "Soft tissue injuries",
      "Physiotherapy at home",
      "Nursing staff",
      "GDA staff",
      "Catheter care",
      "Ryles tube care",
    ],
  },

  // Defaults are the clinic's real contact details; env vars (if set) override them.
  phone: env.NEXT_PUBLIC_PHONE_NUMBER || "+919456938356",
  whatsapp: env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+919456938356",
  email: env.NEXT_PUBLIC_CONTACT_EMAIL || "mozubair1989@gmail.com",

  /** Leave null unless you have a public clinic address. Never invent one. */
  address: null as null | {
    street: string;
    locality: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  },

  /** Optional opening hours (used for display and structured data). Leave empty if by appointment only. */
  hours: [] as { days: string[]; opens: string; closes: string }[],
  hoursNote: "Home visits are scheduled by appointment. Share your preferred date and time and we will confirm.",

  socials: [] as string[], // full profile URLs, e.g. ["https://www.facebook.com/yourpage"]

  /** Service areas. Keep wording honest — coverage depends on your real schedule. */
  serviceAreas: ["Delhi", "Noida", "Greater Noida", "Ghaziabad", "Gurugram", "Faridabad"],
  serviceAreaNote:
    "Home visits are offered across parts of Delhi NCR. Availability depends on your exact location and our team's schedule, so please confirm by phone or WhatsApp before booking.",

  /** Add ONLY real testimonials with the patient's permission. Empty = section hidden. */
  testimonials: [] as { quote: string; name: string; area?: string }[],
};

export const WHATSAPP_MESSAGE =
  "Hello, I would like to enquire about fibre cast plaster / ortho / nursing home services in Delhi NCR.";

/** Message sent when someone taps "Book a Home Visit". The booking now goes straight to WhatsApp. */
export const BOOKING_MESSAGE =
  "Hello, I would like to book a home visit in Delhi NCR.\n\nService needed: \nArea / locality: \nPreferred date & time: \nPatient name: ";

/** "+919456938356" -> "+91 94569 38356" (falls back to the raw value for non-Indian formats). */
export const formatPhone = (raw: string) => {
  const d = raw.replace(/\D/g, "");
  return /^91[6-9]\d{9}$/.test(d) ? `+91 ${d.slice(2, 7)} ${d.slice(7)}` : raw;
};

export const telHref = () => `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;
export const whatsappHref = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
export const displayName = () =>
  real(siteConfig.businessName) ?? siteConfig.shortName;
