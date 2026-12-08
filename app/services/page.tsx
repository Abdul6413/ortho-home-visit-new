import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServiceGrid from "@/components/ServiceGrid";
import CtaBand from "@/components/CtaBand";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Fibre Cast Plaster, Fracture Care & Physiotherapy at Home in Delhi NCR",
  description: "Fibre cast plaster, hairline and linear fracture care, slab cast, soft tissue injury, hand, elbow, ankle and knee casts, physiotherapy, nursing staff, GDA staff, catheter and Ryles tube care at home across Delhi NCR.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Our services" intro="Fibre cast plaster, fracture care, physiotherapy and nursing care at your home in Delhi NCR." crumbs={[{ name: "Services", path: "/services" }]} />
      <ServiceGrid headingId="all-services" heading="Choose a service to learn more" />
      <CtaBand />
    </>
  );
}
