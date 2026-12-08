import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import ServiceGrid from "@/components/ServiceGrid";
import HomeVisitProcess from "@/components/HomeVisitProcess";
import Gallery from "@/components/Gallery";
import WhyChoose from "@/components/WhyChoose";
import DoctorProfile from "@/components/DoctorProfile";
import ServiceAreas from "@/components/ServiceAreas";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CtaBand from "@/components/CtaBand";
import SeoBlock from "@/components/SeoBlock";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Fibre Cast Plaster at Home in Delhi NCR — Ortho Home Services & Physiotherapy",
  description:
    "Fibre cast plaster, fracture care, X-ray review, physiotherapy, nursing staff, GDA staff, catheter and Ryles tube care at home in Delhi, Noida, Gurugram, Ghaziabad and Faridabad. Call or WhatsApp +91 94569 38356.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceGrid />
      <HomeVisitProcess />
      <Gallery />
      <WhyChoose />
      <DoctorProfile compact />
      <SeoBlock />
      <ServiceAreas />
      <Testimonials />
      <CtaBand showWhatsApp={false} />
      <FAQ limit={5} />
      <p className="bg-navy-50 pb-14 text-center"><Link href="/faq" className="font-semibold text-brand-700 underline">See all frequently asked questions</Link></p>
    </>
  );
}
