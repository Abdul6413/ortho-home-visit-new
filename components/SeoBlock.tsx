import Link from "next/link";
import { SERVICES } from "@/lib/constants";
import { siteConfig } from "@/lib/site-config";

/**
 * Plain-language text block that tells visitors AND Google what we do and where.
 * Edit the wording here to change the keywords shown on the home page.
 */
export default function SeoBlock() {
  const areas = siteConfig.serviceAreas;
  return (
    <section aria-labelledby="seo-heading" className="section">
      <div className="container-page">
        <h2 id="seo-heading" className="max-w-3xl text-3xl font-semibold sm:text-4xl">
          Fibre cast plaster &amp; ortho home services in Delhi NCR
        </h2>
        <div className="prose-page mt-6 max-w-3xl">
          <p>
            Looking for a <strong>fibre cast at home in Delhi NCR</strong>? We provide <strong>blue fibre cast</strong>, <strong>plaster of Paris</strong>, slab and splint application at your home in {areas.join(", ")}. Our service also covers <strong>fracture care</strong>, <strong>hairline and non-displaced fracture</strong> cast, <strong>linear fracture</strong> care, <strong>slab cast for swelling</strong>, <strong>soft tissue injury</strong> care, <strong>X-ray review</strong> and <strong>physiotherapy at home</strong>.
          </p>
          <p>
            We make casts for the <strong>hand and wrist, elbow and arm, ankle and foot, and knee and leg</strong>. You can call or message on WhatsApp, share your X-ray if you have one, and we will confirm a suitable time for the visit.
          </p>
        </div>

        <h3 className="mt-8 text-xl font-semibold">Popular searches we cover</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="inline-block rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-sm font-medium text-brand-900 hover:bg-brand-100">
                {s.title} in Delhi NCR
              </Link>
            </li>
          ))}
          {areas.map((a) => (
            <li key={a}>
              <Link href={`/areas-we-serve#${a.toLowerCase().replace(/\s+/g, "-")}`} className="inline-block rounded-full border border-navy-200 bg-white px-3.5 py-1.5 text-sm font-medium text-navy-800 hover:bg-navy-50">
                Fibre cast at home in {a}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
