import { Check, Phone } from "lucide-react";
import BookButton from "./BookButton";
import CallButton from "./CallButton";
import WhatsAppButton from "./WhatsAppButton";
import HeroVideo from "./HeroVideo";
import Link from "next/link";
import { formatPhone, siteConfig, telHref } from "@/lib/site-config";

const TRUST = ["Blue fibre cast plaster", "Fracture care at home", "Physiotherapy at home", "Nursing & GDA staff", "Catheter & Ryles tube care", "All Delhi NCR"];
const MORE = [
  { label: "Nursing staff", href: "/services/nursing-staff-at-home" },
  { label: "GDA staff", href: "/services/gda-staff-at-home" },
  { label: "Catheter", href: "/services/catheter-service-at-home" },
  { label: "Ryles tube", href: "/services/ryles-tube-service-at-home" },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-gradient-to-b from-brand-50/60 to-white">
      <div className="container-page grid items-center gap-8 py-8 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <p className="mb-4 inline-block rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-900">
            Fibre Cast Plaster · Ortho · Nursing Home Services
          </p>
          <h1 id="hero-heading" className="text-[2rem] font-semibold leading-[1.15] sm:text-5xl lg:text-[3.2rem]">
            Fibre Cast Plaster at Home in Delhi NCR
            <span className="mt-2 block text-[1.35rem] font-medium text-brand-700 sm:text-3xl">Fracture care, physiotherapy &amp; nursing staff at your doorstep</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700">
            Blue fibre cast plaster and slab application, hairline and non-displaced fracture care, X-ray review, soft tissue injury care and physiotherapy at home. Nursing staff, GDA staff, catheter and Ryles tube care too, across Delhi, Noida, Gurugram, Ghaziabad and Faridabad.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BookButton location="hero" />
            <CallButton location="hero" />
            <WhatsAppButton location="hero" />
          </div>

          {siteConfig.phone && (
            <p className="mt-4 flex items-center gap-2 text-[15px] text-slate-700">
              <Phone aria-hidden="true" className="h-4 w-4 text-brand-600" />
              Call or WhatsApp:{" "}
              <a href={telHref()} className="font-semibold text-navy-900 underline decoration-brand-500 underline-offset-2">
                {formatPhone(siteConfig.phone)}
              </a>
            </p>
          )}

          <p className="mt-6 flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold text-navy-800">Home care:</span>
            {MORE.map((m) => (
              <Link key={m.href} href={m.href} className="rounded-full border border-brand-200 bg-white px-3 py-1.5 font-medium text-brand-900 hover:bg-brand-50">{m.label}</Link>
            ))}
          </p>

          <ul className="mt-6 grid max-w-xl grid-cols-1 gap-x-6 gap-y-3 text-[15px] font-medium text-navy-800 min-[420px]:grid-cols-2">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-600" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <HeroVideo />
      </div>
    </section>
  );
}
