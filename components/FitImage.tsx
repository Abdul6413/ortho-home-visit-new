import Image from "next/image";
import type { SiteImage } from "@/lib/images";

type Props = {
  image: SiteImage;
  sizes: string;
  /** Tailwind aspect-ratio class for the frame, e.g. "aspect-[4/3]". */
  ratio?: string;
  /** "contain" shows the whole picture (spare space is softly blurred); "cover" fills the frame. */
  fill?: "contain" | "cover";
  priority?: boolean;
  className?: string;
};

/** Fixed-shape frame for a picture. Illustrative (AI) pictures carry a small tag. */
export default function FitImage({ image, sizes, ratio = "aspect-[4/3]", fill = "contain", priority, className = "" }: Props) {
  return (
    <div className={`relative isolate overflow-hidden bg-navy-100 ${ratio} ${className}`}>
      {fill === "contain" && (
        <Image src={image.src} alt="" aria-hidden="true" fill sizes="120px" quality={40} className="-z-10 scale-125 object-cover opacity-60 blur-2xl" />
      )}
      <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className={fill === "cover" ? "object-cover" : "object-contain"} />
      {image.illustrative && (
        <span className="absolute bottom-2 left-2 rounded-full bg-navy-950/75 px-2.5 py-1 text-[11px] font-medium text-white">Illustrative</span>
      )}
    </div>
  );
}
