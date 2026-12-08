import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Gallery — Fibre Cast Plaster & Fracture X-ray at Home in Delhi NCR",
  description: "Pictures of fibre cast plaster home visits in Delhi NCR: blue fibre cast, hand, elbow, ankle and knee casts, fracture X-rays, slab cast and follow-up.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader title="Gallery" intro="A look at fibre cast plaster care at home, from arrival and X-ray review to follow-up." crumbs={[{ name: "Gallery", path: "/gallery" }]} />
      <Gallery full headingId="full-gallery-heading" />
      <CtaBand />
    </>
  );
}
