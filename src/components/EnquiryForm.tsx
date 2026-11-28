"use client";

import { FormEvent } from "react";
import { interestOptions, roleOptions, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

const input =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

/** Short enquiry form. Submitting opens WhatsApp with the details typed in; nothing is sent by email. */
export function EnquiryForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = [
      "Hello SRL Global, I want to start my own pharma business.",
      `Name: ${d.get("name")}`,
      `Phone: ${d.get("phone")}`,
      `City: ${d.get("city")}`,
      `I am a: ${d.get("role")}`,
      `Interested in: ${d.get("interest")}`,
      `Message: ${d.get("message") || "-"}`,
    ].join("\n");
    window.open(whatsappLink(text), "_blank", "noopener");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl bg-white p-6 text-ink shadow-xl sm:grid-cols-2 md:p-8">
      <label className="sr-only" htmlFor="name">Your name</label>
      <input id="name" name="name" required placeholder="Your Name *" autoComplete="name" className={input} />
      <label className="sr-only" htmlFor="phone">Phone</label>
      <input id="phone" name="phone" type="tel" required placeholder="Phone *" autoComplete="tel" className={input} />
      <label className="sr-only" htmlFor="city">City</label>
      <input id="city" name="city" required placeholder="City *" autoComplete="address-level2" className={`${input} sm:col-span-2`} />
      <label className="sr-only" htmlFor="role">I am a</label>
      <select id="role" name="role" required defaultValue="" className={input}>
        <option value="" disabled>
          I am a… *
        </option>
        {roleOptions.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <label className="sr-only" htmlFor="interest">Interested in</label>
      <select id="interest" name="interest" required defaultValue="" className={input}>
        <option value="" disabled>
          Interested in… *
        </option>
        {interestOptions.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <label className="sr-only" htmlFor="message">Message</label>
      <textarea id="message" name="message" rows={3} placeholder="Which products or how many brands are you planning? (optional)" className={`${input} sm:col-span-2`} />
      <button type="submit" className="btn btn-wa justify-center sm:col-span-2">
        <WhatsAppIcon /> Send on WhatsApp
      </button>
      <p className="text-center text-xs text-muted sm:col-span-2">
        Submitting opens WhatsApp with your details already typed in, so our team can reply straight away.
      </p>
    </form>
  );
}
