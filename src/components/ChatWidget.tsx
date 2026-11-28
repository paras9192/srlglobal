"use client";

import Link from "next/link";
import { useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { audienceMessages, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Msg = { from: "bot" | "user"; text: string; link?: { href: string; label: string; external?: boolean } };

const answers: { q: string; a: Msg }[] = [
  {
    q: "How do I start my own pharma business?",
    a: {
      from: "bot",
      text: "Tell us your city, who you sell to and which products you want. We help you pick products, name your brand, design the packs, and then we manufacture and dispatch.",
      link: { href: "/#how-it-works", label: "See the 5 steps" },
    },
  },
  {
    q: "What is a PCD franchise?",
    a: {
      from: "bot",
      text: "You market a ready range of medicines in your area. We manufacture, pack and dispatch them, and you build your business with doctors and chemists.",
      link: { href: whatsappLink(audienceMessages.pcd), label: "Ask about PCD on WhatsApp", external: true },
    },
  },
  {
    q: "Can I get medicines in my own brand name?",
    a: {
      from: "bot",
      text: "Yes. With third-party manufacturing, your brand name goes on every strip, bottle and carton. We test every batch before it leaves the factory.",
      link: { href: whatsappLink(audienceMessages.thirdParty), label: "Ask about own brand on WhatsApp", external: true },
    },
  },
  {
    q: "I want to talk to someone",
    a: {
      from: "bot",
      text: "Message us on WhatsApp or fill in the short form, and our team will reply.",
      link: { href: "/contact#enquiry", label: "Open the form" },
    },
  },
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Hi! 👋 Want to start your own pharma business? Ask me anything." },
  ]);

  const ask = (i: number) => setMsgs((m) => [...m, { from: "user", text: answers[i].q }, answers[i].a]);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 md:bottom-5 md:right-5">
      {open && (
        <div className="flex h-[30rem] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-p800 px-4 py-3 text-white">
            <div>
              <p className="font-semibold">SRL Global Assistant</p>
              <p className="flex items-center gap-1.5 text-xs text-white/70">
                <span className="h-2 w-2 rounded-full bg-green-400" /> Online
              </p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "user" ? "text-right" : ""}>
                <div className={`inline-block max-w-[85%] rounded-2xl px-3 py-2 text-left ${m.from === "user" ? "bg-brand text-white" : "bg-slate-100 text-ink"}`}>
                  {m.text}
                  {m.link &&
                    (m.link.external ? (
                      <a href={m.link.href} target="_blank" rel="noopener" className="mt-1 block font-semibold text-brand-dark underline">
                        {m.link.label} →
                      </a>
                    ) : (
                      <Link href={m.link.href} onClick={() => setOpen(false)} className="mt-1 block font-semibold text-brand-dark underline">
                        {m.link.label} →
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-2 border-t border-slate-100 p-3">
            <div className="flex flex-wrap gap-1.5">
              {answers.map((a, i) => (
                <button key={a.q} onClick={() => ask(i)} className="rounded-full border border-brand/40 px-2.5 py-1 text-xs text-navy hover:bg-brand-light">
                  {a.q}
                </button>
              ))}
            </div>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-2 text-sm font-semibold text-white"
            >
              <Send className="h-4 w-4" /> Talk to us on WhatsApp
            </a>
          </div>
        </div>
      )}
      <div className="flex gap-3">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 md:h-14 md:w-14"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Open chat assistant"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-p800 text-white shadow-lg hover:scale-105 md:h-14 md:w-14"
        >
          {open ? <X /> : <MessageCircle />}
        </button>
      </div>
    </div>
  );
}
