import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LicenseNotice } from "@/components/LicenseNotice";

export const metadata: Metadata = {
  title: "Studio Admin",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4efe7]">
      <div className="flex-1">{children}</div>
      <footer className="border-t border-ink/10 bg-white/70 px-5 py-4 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <LicenseNotice />
        </div>
      </footer>
    </div>
  );
}
