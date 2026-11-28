import Image from "next/image";
import { packs } from "@/content/packs";

/** Grid of real pack shots from the SRL range, captioned by pack format. */
export function PackGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
      {packs.map((p, i) => (
        <figure key={p.src} className="pack-tile reveal" style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
          <div className="relative aspect-[4/3] bg-p50">
            <Image src={p.src} alt={`${p.label} pack from the SRL range: ${p.detail}`} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
          </div>
          <figcaption className="px-4 py-3">
            <span className="block text-sm font-bold text-p900">{p.label}</span>
            <span className="block text-xs text-muted">{p.detail}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
