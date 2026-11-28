"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { nav, site, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";

/**
 * `darkHeroPaths`: routes that open with the dark navy PageHero. Only there does the header start
 * transparent with light text; everywhere else (home, product pages, blog posts, any new page) it is solid.
 */
export function Header({ darkHeroPaths }: { darkHeroPaths: string[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Frosted header once scrolled; hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > 300 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile drawer on navigation; lock page scroll while it is open.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || !darkHeroPaths.includes(pathname.replace(/\/$/, "") || "/");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${hidden && !open ? "-translate-y-full" : ""} ${
          solid ? "bg-white/90 py-2 shadow-[0_8px_30px_-18px_rgba(0,0,0,.25)] backdrop-blur-xl" : "py-4"
        }`}
      >
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:rounded focus:bg-white focus:p-2">
          Skip to content
        </a>
        <div className="mx-auto flex w-[min(1440px,100%)] items-center justify-between gap-6 px-4 md:px-7">
          <Logo size={solid ? 40 : 46} light={!solid} />

          <nav className="hidden min-[1240px]:block" aria-label="Main">
            <ul className="flex items-center">
              {nav.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.label} className="group relative">
                    <Link
                      href={item.href}
                      className={`flex items-center gap-1 whitespace-nowrap px-2.5 py-3 text-[14px] font-semibold transition-colors ${
                        solid ? "text-ink hover:text-accent" : "text-white hover:text-accent2"
                      } ${active ? "!text-accent" : ""}`}
                    >
                      {item.label}
                      {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60 transition group-hover:rotate-180" />}
                    </Link>
                    {item.children && (
                      <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 translate-y-2 pt-2 opacity-0 transition duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                        <ul className="rounded-2xl border border-line bg-white p-2 shadow-[var(--shadow)]">
                          {item.children.map((c) => (
                            <li key={c.label}>
                              <Link href={c.href} className="block rounded-xl px-4 py-2.5 text-sm font-medium text-muted transition hover:bg-p50 hover:pl-5 hover:text-p800">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact#enquiry" className={`btn btn-sm hidden whitespace-nowrap md:inline-flex ${solid ? "btn-primary" : "btn-ghost"}`}>
              Get Started
            </Link>
            <button
              className={`flex h-11 w-11 items-center justify-center rounded-full border min-[1240px]:hidden ${
                solid ? "border-line text-p800" : "border-white/40 text-white"
              }`}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet drawer */}
      <div
        className={`fixed inset-0 z-[60] bg-p900/50 backdrop-blur-sm transition-opacity duration-300 min-[1240px]:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <aside
        className={`fixed inset-y-0 right-0 z-[70] flex w-[min(380px,100%)] flex-col bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] min-[1240px]:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile menu"
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <Logo size={38} />
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center rounded-full bg-p50 text-p800">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-3">
          <ul>
            {nav.map((item) => {
              const isOpen = expanded === item.label;
              return (
                <li key={item.label} className="border-b border-line/70 last:border-0">
                  <div className="flex items-center">
                    <Link href={item.href} className="flex-1 py-3.5 text-[15px] font-semibold text-p900">
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        className={`flex h-9 w-9 items-center justify-center rounded-full transition ${isOpen ? "bg-p800 text-white" : "bg-p50 text-p800"}`}
                        aria-label={`Show ${item.label} links`}
                        aria-expanded={isOpen}
                        onClick={() => setExpanded(isOpen ? null : item.label)}
                      >
                        <ChevronDown className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>
                  {item.children && (
                    <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] pb-3" : "grid-rows-[0fr]"}`}>
                      <ul className="overflow-hidden border-l-2 border-accent/40 pl-4">
                        {item.children.map((c) => (
                          <li key={c.label}>
                            <Link href={c.href} className="block py-2 text-sm text-muted hover:text-accent">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-3 border-t border-line p-5">
          <Link href="/contact#enquiry" className="btn btn-primary w-full justify-center">
            Get Started <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="grid grid-cols-2 gap-3">
            <a href={site.phoneHref} className="btn btn-outline btn-sm justify-center">
              <Phone className="h-4 w-4" /> Call
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-sm justify-center bg-[#25D366] text-white">
              WhatsApp
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
