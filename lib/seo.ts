import type { Metadata } from "next";
import { siteConfig, displayName } from "./site-config";

type Args = { title: string; description: string; path?: string; noIndex?: boolean };

export function buildMetadata({ title, description, path = "/", noIndex }: Args): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: displayName(),
      locale: "en_IN",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

export const absoluteUrl = (path = "/") => `${siteConfig.siteUrl}${path === "/" ? "" : path}`;

export const PRIMARY_KEYWORDS = [
  "fibre cast Delhi NCR",
  "fiber cast at home Delhi",
  "plaster at home Delhi NCR",
  "plaster of Paris at home Delhi",
  "fibre cast home service Noida",
  "fibre cast home service Gurugram",
  "fibre cast home service Ghaziabad",
  "fibre cast home service Faridabad",
  "ortho home services Delhi NCR",
  "ortho home visit Delhi",
  "fracture treatment at home Delhi NCR",
  "fracture plaster at home",
  "hairline fracture treatment Delhi",
  "non displaced fracture cast",
  "linear fracture treatment",
  "slab cast for swelling",
  "soft tissue injury treatment Delhi",
  "physiotherapist at home Delhi NCR",
  "physiotherapy at home Noida",
  "hand wrist elbow ankle knee cast",
  "plaster cast removal at home",
  "X-ray fracture review at home",
  "blue fibre cast",
  "cast and plaster service near me",
  "nursing staff at home Delhi NCR",
  "GDA staff at home Delhi",
  "general duty assistant at home Noida",
  "catheter service at home Delhi NCR",
  "Ryles tube insertion at home Delhi",
  "NG tube feeding at home Delhi NCR",
];
