import type { ReactNode } from "react";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-lagoon">Legal</p>
      <h1 className="mt-3 font-display text-5xl font-medium leading-none">{title}</h1>
      <p className="mt-3 text-sm text-ink/50">Last updated: {updated}</p>
      <div className="legal mt-8 rounded-[2rem] bg-white p-6 shadow-lg sm:p-10">{children}</div>
    </div>
  );
}
