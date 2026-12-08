import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import DoctorProfile from "@/components/DoctorProfile";
import CtaBand from "@/components/CtaBand";
import EmergencyNotice from "@/components/EmergencyNotice";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Our Fibre Cast & Ortho Home Services",
  description: "Fibre cast plaster, fracture care and physiotherapy at home across Delhi NCR: who we are, what we do and how a visit works.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About us" intro="Fibre cast plaster and ortho care that comes to you, with time to listen and explain." crumbs={[{ name: "About", path: "/about" }]} />
      <DoctorProfile />
      <div className="container-page pb-6"><EmergencyNotice /></div>
      <CtaBand />
    </>
  );
}
