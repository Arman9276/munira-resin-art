import { SITE } from "@/lib/config";

const LICENSE_URL = "https://www.gnu.org/licenses/agpl-3.0.html";

export function LicenseNotice({ inverted = false }: { inverted?: boolean }) {
  const mutedText = inverted ? "text-pearl/55" : "text-ink/60";
  const linkText = inverted ? "text-pearl underline decoration-gold/70 underline-offset-4 hover:text-gold" : "text-ink underline decoration-lagoon/50 underline-offset-4 hover:text-lagoon";

  return (
    <div className={`flex flex-col gap-3 text-xs leading-relaxed sm:flex-row sm:items-center sm:justify-between ${mutedText}`}>
      <p className="max-w-3xl">
        © 2026 Munira Resin Art. This software is licensed under GNU AGPL-3.0-only,
        provided without warranty. You may convey it under the terms of that license.
      </p>
      <nav aria-label="Software license and source" className="flex shrink-0 flex-wrap gap-x-5 gap-y-2">
        {SITE.sourceCodeUrl ? (
          <a className={linkText} href={SITE.sourceCodeUrl} target="_blank" rel="noopener noreferrer">
            Source code
          </a>
        ) : null}
        <a className={linkText} href={LICENSE_URL} target="_blank" rel="noopener noreferrer">
          AGPL-3.0 license
        </a>
      </nav>
    </div>
  );
}
