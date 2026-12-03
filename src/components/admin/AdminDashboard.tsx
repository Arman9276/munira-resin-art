"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Logo } from "@/components/Logo";
import { CATEGORIES, MOODS, ORDER_STATUSES, money, waLink } from "@/lib/config";

type OrderItem = { productId: number; name: string; qty: number; price: number };
type AOrder = {
  id: number; code: string; customerName: string; email: string; phone: string; address: string; city: string;
  postalCode: string; country: string; notes: string; items: OrderItem[]; subtotal: number; status: string;
  emailStatus: string; whatsappStatus: string; createdAt: string; confirmedAt: string | null;
};
type AProduct = {
  id: number; slug: string; name: string; category: string; mood: string; price: number; compareAtPrice: number | null;
  shortDescription: string; description: string; details: string; images: string[]; stock: number;
  featured: boolean; madeToOrder: boolean; active: boolean;
};
type AEnquiry = { id: number; name: string; email: string; phone: string; kind: string; message: string; status: string; createdAt: string };
type Data = { orders: AOrder[]; products: AProduct[]; enquiries: AEnquiry[] };
type Status = { email: boolean; whatsappApi: boolean; whatsappNumber: boolean };

const TABS = ["Overview", "Orders", "Products", "Enquiries", "Setup"] as const;
type Tab = (typeof TABS)[number];

const statusColor: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-emerald-100 text-emerald-800",
  in_progress: "bg-sky-100 text-sky-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-teal-100 text-teal-800",
  cancelled: "bg-rose-100 text-rose-800",
};

const fmt = (d: string) => new Date(d).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

export function AdminDashboard({ status }: { status: Status }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("Overview");
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const [note, setNote] = useState<{ text: string; link?: string } | null>(null);

  const load = useCallback(async () => {
    setError("");
    try {
      const res = await fetch("/api/admin/data", { cache: "no-store" });
      if (res.status === 401) {
        router.refresh();
        return;
      }
      if (!res.ok) {
        setError("Could not load studio data. Check the database connection and try again.");
        return;
      }
      setData(await res.json());
    } catch {
      setError("Connection problem while loading studio data. Check your internet or local server and try again.");
    }
  }, [router]);

  useEffect(() => {
    load();
  }, [load]);

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.refresh();
  }

  const pending = data?.orders.filter((o) => o.status === "pending").length ?? 0;
  const newEnq = data?.enquiries.filter((e) => e.status === "new").length ?? 0;

  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Logo size={38} />
          <div className="flex items-center gap-2 text-sm">
            <a href="/" target="_blank" rel="noopener noreferrer" className="hidden rounded-full px-4 py-2 font-semibold hover:bg-sand sm:block">View website ↗</a>
            <button onClick={() => load()} className="rounded-full border border-ink/10 bg-white px-4 py-2 font-semibold hover:bg-sand" aria-label="Refresh studio data">Refresh</button>
            <button onClick={logout} className="btn-ink rounded-full px-5 py-2">Log out</button>
          </div>
        </div>
        <nav className="no-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-3 pb-2">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`relative whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold transition ${tab === t ? "bg-ink text-goldlt" : "text-ink/60 hover:bg-sand"}`}
            >
              {t}
              {t === "Orders" && pending > 0 && <span className="ml-2 rounded-full bg-rose px-2 py-0.5 text-xs text-white">{pending}</span>}
              {t === "Enquiries" && newEnq > 0 && <span className="ml-2 rounded-full bg-rose px-2 py-0.5 text-xs text-white">{newEnq}</span>}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        {note && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-ink p-4 text-sm text-pearl">
            <span>{note.text}</span>
            <div className="flex gap-2">
              {note.link && (
                <a href={note.link} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-5 py-2 font-bold text-white">
                  Open WhatsApp to send ↗
                </a>
              )}
              <button onClick={() => setNote(null)} className="rounded-full bg-white/10 px-4 py-2">Dismiss</button>
            </div>
          </div>
        )}
        {error && <p className="mb-4 rounded-xl bg-rose/20 p-3 text-sm font-semibold">{error}</p>}
        {!data ? (
          <p className="py-20 text-center text-ink/50">Loading…</p>
        ) : tab === "Overview" ? (
          <Overview data={data} go={setTab} />
        ) : tab === "Orders" ? (
          <Orders data={data} reload={load} setNote={setNote} />
        ) : tab === "Products" ? (
          <Products data={data} reload={load} />
        ) : tab === "Enquiries" ? (
          <Enquiries data={data} reload={load} />
        ) : (
          <Setup status={status} />
        )}
      </main>
    </div>
  );
}

/* ------------------------------------------------------------ Overview -- */
function Overview({ data, go }: { data: Data; go: (t: Tab) => void }) {
  const revenue = data.orders.filter((o) => !["pending", "cancelled"].includes(o.status)).reduce((s, o) => s + o.subtotal, 0);
  const stats = [
    { l: "Orders to confirm", v: data.orders.filter((o) => o.status === "pending").length, t: "Orders" as Tab, c: "from-amber-200 to-amber-50" },
    { l: "Confirmed value", v: money(revenue), t: "Orders" as Tab, c: "from-emerald-200 to-emerald-50" },
    { l: "New enquiries", v: data.enquiries.filter((e) => e.status === "new").length, t: "Enquiries" as Tab, c: "from-sky-200 to-sky-50" },
    { l: "Live products", v: data.products.filter((p) => p.active).length, t: "Products" as Tab, c: "from-fuchsia-200 to-fuchsia-50" },
  ];
  const low = data.products.filter((p) => p.active && !p.madeToOrder && p.stock <= 2);
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <button key={s.l} onClick={() => go(s.t)} className={`rounded-3xl bg-gradient-to-br ${s.c} p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg`}>
            <p className="text-sm font-semibold text-ink/60">{s.l}</p>
            <p className="mt-2 font-display text-4xl">{s.v}</p>
          </button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="font-display text-2xl">Latest orders</h2>
          <div className="mt-4 divide-y divide-ink/5">
            {data.orders.slice(0, 6).map((o) => (
              <div key={o.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <div><b>{o.code}</b><p className="text-ink/50">{o.customerName} · {fmt(o.createdAt)}</p></div>
                <div className="text-right"><b>{money(o.subtotal)}</b>
                  <span className={`ml-2 rounded-full px-2.5 py-1 text-xs font-bold ${statusColor[o.status]}`}>{o.status}</span></div>
              </div>
            ))}
            {data.orders.length === 0 && <p className="py-6 text-center text-ink/50">No orders yet. They will appear here.</p>}
          </div>
        </section>
        <section className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="font-display text-2xl">Needs attention</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {low.map((p) => (
              <li key={p.id} className="rounded-2xl bg-rose/15 p-3">⚠ <b>{p.name}</b> — {p.stock === 0 ? "sold out" : `only ${p.stock} left`}</li>
            ))}
            {data.orders.filter((o) => o.status === "pending").slice(0, 5).map((o) => (
              <li key={o.id} className="rounded-2xl bg-amber-100 p-3">🕒 Confirm order <b>{o.code}</b> from {o.customerName}</li>
            ))}
            {low.length === 0 && data.orders.every((o) => o.status !== "pending") && <li className="py-6 text-center text-ink/50">All caught up ✨</li>}
          </ul>
        </section>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- Orders -- */
function Orders({ data, reload, setNote }: { data: Data; reload: () => void; setNote: (n: { text: string; link?: string } | null) => void }) {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const [busy, setBusy] = useState<number | null>(null);
  const list = data.orders.filter((o) => filter === "all" || o.status === filter);

  async function act(id: number, body: object) {
    setBusy(id);
    const res = await fetch(`/api/admin/orders/${id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const d = await res.json().catch(() => ({}));
    setBusy(null);
    if (!res.ok) {
      setNote({ text: d.error || "Action failed" });
      return;
    }
    if (d.email) {
      const em = d.email.ok ? "✅ Email sent to customer." : `⚠️ Email NOT sent: ${d.email.error}.`;
      const wa = d.whatsapp.ok ? "✅ WhatsApp sent automatically." : d.whatsapp.skipped ? "📲 Tap the button to send the WhatsApp message (one tap)." : `⚠️ WhatsApp API failed: ${d.whatsapp.error}. Use the button to send manually.`;
      setNote({ text: `Order confirmed. ${em} ${wa}`, link: d.whatsapp.ok ? undefined : d.whatsappLink });
    }
    reload();
  }

  return (
    <div>
      <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto">
        {["all", ...ORDER_STATUSES].map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold ${filter === s ? "bg-ink text-goldlt" : "bg-white text-ink/60"}`}>
            {s.replace("_", " ")} {s !== "all" && `(${data.orders.filter((o) => o.status === s).length})`}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {list.length === 0 && <p className="rounded-3xl bg-white p-10 text-center text-ink/50">No orders here.</p>}
        {list.map((o) => (
          <div key={o.id} className="overflow-hidden rounded-3xl bg-white shadow-sm">
            <button onClick={() => setOpen(open === o.id ? null : o.id)} className="flex w-full flex-wrap items-center justify-between gap-3 p-5 text-left">
              <div>
                <p className="font-bold">{o.code} <span className={`ml-2 rounded-full px-2.5 py-1 text-xs font-bold ${statusColor[o.status]}`}>{o.status.replace("_", " ")}</span></p>
                <p className="text-sm text-ink/55">{o.customerName} · {fmt(o.createdAt)}</p>
              </div>
              <p className="font-display text-2xl">{money(o.subtotal)}</p>
            </button>
            {open === o.id && (
              <div className="border-t border-ink/5 bg-pearl/60 p-5 text-sm">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="font-bold">Items</h4>
                    {o.items.map((i, k) => <p key={k}>{i.name} × {i.qty} — {money(i.price * i.qty)}</p>)}
                    <p className="mt-2 font-bold">Total: {money(o.subtotal)} <span className="font-normal text-ink/50">(excl. shipping)</span></p>
                    {o.notes && <p className="mt-3 rounded-xl bg-white p-3"><b>Notes:</b> {o.notes}</p>}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold">Customer</h4>
                    <p>{o.customerName}</p>
                    <p><a className="underline" href={`mailto:${o.email}`}>{o.email}</a></p>
                    <p>{o.phone}</p>
                    <p>{o.address}, {o.city} {o.postalCode}, {o.country}</p>
                    <p className="pt-2 text-ink/60">Email: <b>{o.emailStatus}</b> · WhatsApp: <b>{o.whatsappStatus}</b>{o.confirmedAt && ` · Confirmed ${fmt(o.confirmedAt)}`}</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {o.status === "pending" ? (
                    <button disabled={busy === o.id} onClick={() => act(o.id, { action: "confirm" })} className="btn-gold rounded-full px-6 py-3">
                      {busy === o.id ? "Sending…" : "✓ Confirm order & notify customer"}
                    </button>
                  ) : o.status !== "cancelled" ? (
                    <button disabled={busy === o.id} onClick={() => act(o.id, { action: "resend" })} className="rounded-full bg-sand px-5 py-3 font-bold">
                      {busy === o.id ? "Sending…" : "Resend confirmation"}
                    </button>
                  ) : null}
                  {waLink(`Hi ${o.customerName}! This is Munira from Munira Resin Art regarding your order ${o.code}.`, o.phone) && (
                    <a href={waLink(`Hi ${o.customerName}! This is Munira from Munira Resin Art regarding your order ${o.code}.`, o.phone) ?? undefined} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-5 py-3 font-bold text-white">
                      Chat on WhatsApp
                    </a>
                  )}
                  <select value={o.status} onChange={(e) => act(o.id, { action: "status", status: e.target.value })} className="field !w-auto !py-2.5" aria-label="Status">
                    {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
                  </select>
                  <button
                    onClick={() => confirm(`Delete order ${o.code}? This cannot be undone.`) && act(o.id, { action: "delete" })}
                    className="ml-auto rounded-full px-4 py-3 font-semibold text-rose-700 hover:bg-rose-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ Products -- */
const emptyProduct = (): Omit<AProduct, "id" | "slug"> => ({
  name: "", category: CATEGORIES[0], mood: "ocean", price: 0, compareAtPrice: null, shortDescription: "", description: "",
  details: "", images: [], stock: 1, featured: false, madeToOrder: false, active: true,
});

function Products({ data, reload }: { data: Data; reload: () => void }) {
  const [editing, setEditing] = useState<(Omit<AProduct, "id" | "slug"> & { id?: number }) | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState("");
  const [query, setQuery] = useState("");
  const filteredProducts = data.products.filter((p) =>
    `${p.name} ${p.category} ${p.shortDescription}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  async function save() {
    if (!editing) return;
    setSaving(true);
    setMsg("");
    const res = await fetch(editing.id ? `/api/admin/products/${editing.id}` : "/api/admin/products", {
      method: editing.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    const d = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok) {
      setMsg(d.error || "Could not save");
      return;
    }
    setEditing(null);
    reload();
  }

  async function upload(files: FileList | null) {
    if (!files || !editing) return;
    setUploading(true);
    setMsg("");
    const urls: string[] = [];
    for (const f of Array.from(files).slice(0, 8)) {
      const fd = new FormData();
      fd.append("file", f);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const d = await res.json().catch(() => ({}));
      if (res.ok) urls.push(d.url);
      else setMsg(d.error || "Upload failed");
    }
    setEditing((e) => (e ? { ...e, images: [...e.images, ...urls].slice(0, 8) } : e));
    setUploading(false);
  }

  async function del(p: AProduct) {
    if (!confirm(`Delete “${p.name}”? Existing orders are kept.`)) return;
    await fetch(`/api/admin/products/${p.id}`, { method: "DELETE" });
    reload();
  }

  async function toggle(p: AProduct, patch: Partial<AProduct>) {
    await fetch(`/api/admin/products/${p.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...p, ...patch }) });
    reload();
  }

  const set = <K extends keyof AProduct>(k: K, v: AProduct[K]) => setEditing((e) => (e ? { ...e, [k]: v } : e));

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-3xl">Products ({data.products.length})</h2>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a product…"
            aria-label="Find a product"
            className="field sm:!w-64"
          />
          <button onClick={() => setEditing(emptyProduct())} className="btn-gold whitespace-nowrap rounded-full px-6 py-3">+ Add product</button>
        </div>
      </div>
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl bg-white p-10 text-center text-ink/55">
          {data.products.length ? "No products match that search." : "No products yet. Add your first resin artwork above."}
        </div>
      ) : (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((p) => (
          <div key={p.id} className={`flex gap-4 rounded-3xl bg-white p-4 shadow-sm ${p.active ? "" : "opacity-60"}`}>
            <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-sand">
              <Image src={p.images[0] ?? "/products/hero.svg"} alt="" fill sizes="100px" className="object-cover" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col text-sm">
              <b className="truncate">{p.name}</b>
              <span className="text-ink/50">{p.category}</span>
              <span className="font-display text-lg">{money(p.price)} <span className="text-xs text-ink/50">· {p.madeToOrder ? "made to order" : `${p.stock} in stock`}</span></span>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                <button onClick={() => setEditing(p)} className="rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-goldlt">Edit</button>
                <button onClick={() => toggle(p, { active: !p.active })} className="rounded-full bg-sand px-3 py-1.5 text-xs font-bold">{p.active ? "Hide" : "Show"}</button>
                <button onClick={() => toggle(p, { featured: !p.featured })} className={`rounded-full px-3 py-1.5 text-xs font-bold ${p.featured ? "bg-goldlt" : "bg-sand"}`}>★</button>
                <button onClick={() => del(p)} className="rounded-full px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-50">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-end bg-ink/60 p-0 backdrop-blur-sm sm:place-items-center sm:p-4">
          <div className="max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] bg-white p-6 sm:rounded-[2rem] sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl">{editing.id ? "Edit product" : "New product"}</h3>
              <button onClick={() => setEditing(null)} aria-label="Close" className="h-10 w-10 rounded-full hover:bg-sand">✕</button>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2"><span className="mb-1 block text-sm font-semibold">Name *</span>
                <input className="field" value={editing.name} onChange={(e) => set("name", e.target.value)} /></label>
              <label><span className="mb-1 block text-sm font-semibold">Category</span>
                <select className="field" value={editing.category} onChange={(e) => set("category", e.target.value)}>
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
              <label><span className="mb-1 block text-sm font-semibold">Mood</span>
                <select className="field" value={editing.mood} onChange={(e) => set("mood", e.target.value)}>
                  {MOODS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}</select></label>
              <label><span className="mb-1 block text-sm font-semibold">Price *</span>
                <input type="number" min={0} className="field" value={editing.price} onChange={(e) => set("price", Number(e.target.value))} /></label>
              <label><span className="mb-1 block text-sm font-semibold">Old price (shows discount)</span>
                <input type="number" min={0} className="field" value={editing.compareAtPrice ?? ""} onChange={(e) => set("compareAtPrice", e.target.value === "" ? null : Number(e.target.value))} /></label>
              <label><span className="mb-1 block text-sm font-semibold">Stock</span>
                <input type="number" min={0} className="field" value={editing.stock} onChange={(e) => set("stock", Number(e.target.value))} /></label>
              <div className="flex flex-wrap items-end gap-4 pb-2 text-sm font-semibold">
                {([["featured", "Featured"], ["madeToOrder", "Made to order"], ["active", "Visible"]] as const).map(([k, l]) => (
                  <label key={k} className="flex items-center gap-2"><input type="checkbox" className="h-5 w-5 accent-[#17a398]" checked={editing[k]} onChange={(e) => set(k, e.target.checked)} />{l}</label>
                ))}
              </div>
              <label className="sm:col-span-2"><span className="mb-1 block text-sm font-semibold">Short line</span>
                <input className="field" value={editing.shortDescription} onChange={(e) => set("shortDescription", e.target.value)} /></label>
              <label className="sm:col-span-2"><span className="mb-1 block text-sm font-semibold">Description</span>
                <textarea rows={4} className="field" value={editing.description} onChange={(e) => set("description", e.target.value)} /></label>
              <label className="sm:col-span-2"><span className="mb-1 block text-sm font-semibold">Details & care (size, materials, lead time)</span>
                <textarea rows={4} className="field" value={editing.details} onChange={(e) => set("details", e.target.value)} /></label>
              <div className="sm:col-span-2">
                <span className="mb-2 block text-sm font-semibold">Photos (first one is the cover)</span>
                <div className="flex flex-wrap gap-3">
                  {editing.images.map((src, i) => (
                    <div key={src} className="relative h-24 w-20 overflow-hidden rounded-xl bg-sand">
                      <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                      <button onClick={() => set("images", editing.images.filter((_, k) => k !== i))} className="absolute right-1 top-1 h-6 w-6 rounded-full bg-ink/80 text-xs text-white" aria-label="Remove photo">✕</button>
                      {i > 0 && <button onClick={() => set("images", [src, ...editing.images.filter((_, k) => k !== i)])} className="absolute bottom-1 left-1 rounded bg-white/90 px-1 text-[10px] font-bold">Cover</button>}
                    </div>
                  ))}
                  <label className="grid h-24 w-20 cursor-pointer place-items-center rounded-xl border-2 border-dashed border-ink/20 text-center text-xs font-semibold text-ink/50 hover:border-lagoon">
                    {uploading ? "…" : "+ Upload"}
                    <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="hidden" onChange={(e) => upload(e.target.files)} />
                  </label>
                </div>
              </div>
            </div>
            {msg && <p role="alert" className="mt-4 rounded-xl bg-rose/20 p-3 text-sm font-semibold">{msg}</p>}
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setEditing(null)} className="rounded-full px-6 py-3 font-semibold hover:bg-sand">Cancel</button>
              <button disabled={saving || uploading} onClick={save} className="btn-gold rounded-full px-8 py-3">{saving ? "Saving…" : "Save product"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ----------------------------------------------------------- Enquiries -- */
function Enquiries({ data, reload }: { data: Data; reload: () => void }) {
  async function mark(id: number, status: string) {
    await fetch(`/api/admin/enquiries/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    reload();
  }
  async function del(id: number) {
    if (!confirm("Delete this enquiry?")) return;
    await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    reload();
  }
  return (
    <div className="space-y-3">
      <h2 className="mb-4 font-display text-3xl">Enquiries ({data.enquiries.length})</h2>
      {data.enquiries.length === 0 && <p className="rounded-3xl bg-white p-10 text-center text-ink/50">No enquiries yet.</p>}
      {data.enquiries.map((e) => (
        <div key={e.id} className="rounded-3xl bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold">{e.name}
              <span className={`ml-2 rounded-full px-2.5 py-1 text-xs ${e.kind === "custom" ? "bg-goldlt" : "bg-sand"}`}>{e.kind}</span>
              <span className={`ml-2 rounded-full px-2.5 py-1 text-xs ${e.status === "new" ? "bg-rose/30" : "bg-emerald-100"}`}>{e.status}</span></p>
            <span className="text-sm text-ink/50">{fmt(e.createdAt)}</span>
          </div>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed">{e.message}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm font-bold">
            <a href={`mailto:${e.email}?subject=${encodeURIComponent("Your enquiry — Munira Resin Art")}`} className="rounded-full bg-ink px-4 py-2 text-goldlt">Reply by email</a>
            {e.phone && waLink(`Hi ${e.name}! This is Munira from Munira Resin Art, replying to your enquiry.`, e.phone) && <a href={waLink(`Hi ${e.name}! This is Munira from Munira Resin Art, replying to your enquiry.`, e.phone) ?? undefined} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-4 py-2 text-white">WhatsApp</a>}
            <button onClick={() => mark(e.id, e.status === "new" ? "replied" : "new")} className="rounded-full bg-sand px-4 py-2">{e.status === "new" ? "Mark replied" : "Mark new"}</button>
            <button onClick={() => del(e.id)} className="rounded-full px-4 py-2 text-rose-700 hover:bg-rose-50">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* --------------------------------------------------------------- Setup -- */
function Setup({ status }: { status: Status }) {
  const items = useMemo(
    () => [
      { ok: status.email, t: "Email (Gmail SMTP)", d: "Needed to email order confirmations. Set GMAIL_USER and GMAIL_APP_PASSWORD in .env." },
      { ok: status.whatsappNumber, t: "WhatsApp business number", d: "Powers every “Enquire on WhatsApp” button. Set NEXT_PUBLIC_WHATSAPP_NUMBER (digits, with country code)." },
      { ok: status.whatsappApi, t: "WhatsApp automatic messages (optional)", d: "Without it, confirming an order gives you a one-tap button to send the WhatsApp message. With the Meta Cloud API it sends automatically." },
    ],
    [status],
  );
  return (
    <div className="max-w-2xl space-y-4">
      <h2 className="font-display text-3xl">Service status</h2>
      {items.map((i) => (
        <div key={i.t} className="flex gap-4 rounded-3xl bg-white p-5 shadow-sm">
          <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-bold text-white ${i.ok ? "bg-emerald-500" : "bg-amber-500"}`}>{i.ok ? "✓" : "!"}</span>
          <div><p className="font-bold">{i.t} — {i.ok ? "connected" : "not set up"}</p><p className="text-sm text-ink/60">{i.d}</p></div>
        </div>
      ))}
      <section className="rounded-3xl border border-lagoon/20 bg-white p-6 shadow-sm">
        <h3 className="font-display text-2xl">WhatsApp setup — free manual option</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/65">
          Add NEXT_PUBLIC_WHATSAPP_NUMBER in .env using digits only, including your country code. For example, an Indian number begins with 91. Restart the website after saving. The Meta WhatsApp API is optional; without it, you can still open a pre-written WhatsApp message from an order in this dashboard.
        </p>
      </section>
      <section className="rounded-3xl border border-lagoon/20 bg-white p-6 shadow-sm">
        <h3 className="font-display text-2xl">Order requests — no payment gateway</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/65">
          Customers send an order request on the website. You check stock and delivery, then confirm the order in the Orders tab. Share shipping and payment instructions personally by WhatsApp or email. The website does not collect payments online, so no payment gateway is required.
        </p>
      </section>
      <p className="text-sm text-ink/50">Full step-by-step instructions are in README.md in your project folder.</p>
    </div>
  );
}
