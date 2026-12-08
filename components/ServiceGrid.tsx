import ServiceCard from "./ServiceCard";
import { SERVICES } from "@/lib/constants";

type Props = { headingId?: string; heading?: string };

export default function ServiceGrid({ headingId = "services-heading", heading = "Fibre cast plaster, ortho, physiotherapy & nursing care at home" }: Props) {
  const ortho = SERVICES.filter((s) => s.category === "ortho");
  const care = SERVICES.filter((s) => s.category === "care");
  return (
    <section aria-labelledby={headingId} className="section">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 id={headingId} className="text-3xl font-semibold sm:text-4xl">{heading}</h2>
          <p className="mt-3 text-lg text-slate-700">
            Fibre cast plaster and care for fractures and injuries, plus nursing and home-care staff, at your home in Delhi NCR. We will advise if you need an X-ray or a hospital visit.
          </p>
        </div>

        <h3 className="mt-10 text-2xl font-semibold">Fibre cast plaster, fracture &amp; physiotherapy</h3>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {ortho.map((s) => <ServiceCard key={s.slug} service={s} />)}
        </div>

        <h3 id="home-care-staff" className="mt-14 text-2xl font-semibold">Nursing &amp; home-care staff</h3>
        <p className="mt-2 max-w-2xl text-slate-700">Trained staff for patients who are recovering or need regular care at home, as advised by their doctor.</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {care.map((s) => <ServiceCard key={s.slug} service={s} />)}
        </div>
      </div>
    </section>
  );
}
