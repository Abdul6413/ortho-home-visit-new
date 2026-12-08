import Image from "next/image";
import type { SiteImage } from "@/lib/images";

type Props = { image: SiteImage; sizes: string; priority?: boolean; className?: string; showCaption?: boolean };

/** A photo at its natural proportions with an optional caption. Illustrative (AI) pictures carry a small tag. */
export default function Photo({ image, sizes, priority, className = "", showCaption = true }: Props) {
  return (
    <figure className={className}>
      <div className="relative">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full rounded-2xl shadow-soft ring-1 ring-navy-100"
        />
        {image.illustrative && (
          <span className="absolute bottom-2 left-2 rounded-full bg-navy-950/75 px-2.5 py-1 text-[11px] font-medium text-white">Illustrative</span>
        )}
      </div>
      {showCaption && <figcaption className="mt-2 text-sm leading-snug text-slate-600">{image.caption}</figcaption>}
    </figure>
  );
}
