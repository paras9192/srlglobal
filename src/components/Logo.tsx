import Image from "next/image";
import Link from "next/link";

/** Brand mark (the turquoise tiles + heart handshake), shared with the SRL Life logo. */
export function LogoMark({ size = 44, light = false }: { size?: number; light?: boolean }) {
  return (
    <Image
      src={light ? "/logo-mark-light.png" : "/logo-mark.png"}
      alt=""
      aria-hidden
      width={218}
      height={216}
      priority
      className="shrink-0"
      style={{ width: size, height: "auto" }}
    />
  );
}

/** Horizontal lockup: mark + "srl inc" wordmark with the "Saving Lives Globally" tagline, cut from the official logo. */
export function Logo({ light = false, size = 44 }: { light?: boolean; size?: number }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="SRL Global home">
      <LogoMark size={size} light={light} />
      <Image
        src={light ? "/logo-text-light.png" : "/logo-text.png"}
        alt="srl inc, Saving Lives Globally"
        width={454}
        height={246}
        priority
        style={{ height: size, width: "auto" }}
      />
    </Link>
  );
}
