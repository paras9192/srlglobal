import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-[radial-gradient(900px_500px_at_0%_0%,#e2f5f3,transparent_60%),#fbfcfd] pb-16 pt-32">
      <div className="container-x text-center">
        <p className="font-script text-4xl text-accent">Oops</p>
        <h1 className="mt-2 font-serif text-[clamp(2.2rem,5vw,3.6rem)] leading-tight text-p900">We couldn&apos;t find that page</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">The link may be old or mistyped. Head back home, or message us and we will help you directly.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Back to Home <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-wa">
            <WhatsAppIcon /> WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
