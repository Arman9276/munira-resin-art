"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";

export function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: fd.get("email"), password: fd.get("password") }),
    });
    if (res.ok) {
      router.refresh();
    } else {
      const d = await res.json().catch(() => ({}));
      setError(d.error || "Login failed");
      setBusy(false);
    }
  }

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-ink p-4">
      <div className="pointer-events-none absolute -left-20 top-0 h-96 w-96 animate-morph bg-lagoon/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 animate-morph bg-gold/25 blur-3xl" />
      <form onSubmit={submit} className="page-in relative w-full max-w-sm space-y-5 rounded-[2rem] border border-white/10 bg-white/95 p-8 shadow-2xl">
        <div className="flex justify-center"><Logo size={48} /></div>
        <h1 className="text-center font-display text-2xl">Studio admin</h1>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Email</span>
          <input name="email" type="email" required autoComplete="username" className="field" /></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Password</span>
          <input name="password" type="password" required autoComplete="current-password" className="field" /></label>
        {error && <p role="alert" className="rounded-xl bg-rose/20 p-3 text-sm font-semibold text-[#8a2d28]">{error}</p>}
        <button disabled={busy} className="btn-ink h-12 w-full rounded-full">{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </div>
  );
}
