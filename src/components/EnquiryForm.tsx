"use client";

import Link from "next/link";
import { useState } from "react";

export function EnquiryForm({ kind, placeholder }: { kind: "custom" | "general"; placeholder: string }) {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    setState("busy");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          name: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          message: fd.get("message"),
          website: fd.get("website"),
          consent: fd.get("consent") === "on",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setState("idle");
        return;
      }
      setState("done");
    } catch {
      setError("Network problem. Please try again.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-[2rem] bg-white p-10 text-center shadow-lg">
        <div className="mx-auto mb-5 grid h-20 w-20 animate-morph place-items-center bg-gradient-to-br from-seafoam to-goldlt text-3xl">✓</div>
        <h3 className="font-display text-3xl">Message sent!</h3>
        <p className="mt-2 text-ink/65">Thank you — Munira will reply to your email (or WhatsApp) soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-[2rem] bg-white p-6 shadow-lg sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="mb-1 block text-sm font-semibold">Your name *</span>
          <input name="name" required autoComplete="name" className="field" /></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Email *</span>
          <input name="email" type="email" required autoComplete="email" className="field" /></label>
        <label className="block sm:col-span-2"><span className="mb-1 block text-sm font-semibold">WhatsApp number (optional)</span>
          <input name="phone" type="tel" autoComplete="tel" className="field" placeholder="+91 98765 43210" /></label>
        <label className="block sm:col-span-2"><span className="mb-1 block text-sm font-semibold">Your message *</span>
          <textarea name="message" required rows={5} minLength={5} className="field" placeholder={placeholder} /></label>
      </div>
      {/* honeypot */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="flex items-start gap-3 text-sm text-ink/70">
        <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 accent-[#17a398]" />
        <span>I agree that my details will be used to reply to me, as described in the <Link href="/privacy" className="font-semibold underline" target="_blank">Privacy Policy</Link>.</span>
      </label>
      {error && <p role="alert" className="rounded-xl bg-rose/20 p-3 text-sm font-semibold text-[#8a2d28]">{error}</p>}
      <button disabled={state === "busy"} className="btn-gold h-14 w-full rounded-full text-base">
        {state === "busy" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
