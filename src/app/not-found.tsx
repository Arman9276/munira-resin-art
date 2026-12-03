import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <div className="mx-auto mb-8 h-32 w-32 animate-morph bg-gradient-to-br from-seafoam via-lagoon/50 to-goldlt" />
        <h1 className="font-display text-6xl font-medium">Lost in the pour</h1>
        <p className="mt-3 text-ink/60">We couldn&apos;t find that page — but the collection is right here.</p>
        <Link href="/collection" className="btn-gold mt-8 inline-block rounded-full px-8 py-4">Back to the collection</Link>
      </div>
    </div>
  );
}
