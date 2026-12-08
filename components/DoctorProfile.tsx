import Link from "next/link";
import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";

/** "About our service" block (file name kept as DoctorProfile so existing imports keep working). */
export default function DoctorProfile({ compact = false }: { compact?: boolean }) {
  const t = siteConfig.team;
  const img = IMAGES.realCastFoot;
  return (
    <section aria-labelledby="team-heading" className={compact ? "section bg-navy-50" : "section"}>
      <div className="container-page grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Image
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          sizes="(min-width: 1024px) 380px, 90vw"
          className="mx-auto h-auto w-full max-w-sm rounded-3xl shadow-soft"
        />
        <div>
          <h2 id="team-heading" className="text-3xl font-semibold sm:text-4xl">{t.heading}</h2>
          <p className="mt-2 text-lg text-brand-700">Fibre cast plaster, physiotherapy &amp; nursing care · Delhi NCR</p>
          <p className="mt-6 max-w-prose leading-relaxed text-slate-700">{t.summary}</p>

          <h3 className="mt-8 text-xl font-semibold">What we do</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {t.expertise.map((e) => (
              <li key={e} className="rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-sm font-medium text-brand-900">{e}</li>
            ))}
          </ul>

          {compact && <Link href="/about" className="btn btn-outline mt-8">Read more about us</Link>}
        </div>
      </div>
    </section>
  );
}
