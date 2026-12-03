import { useId } from "react";

export function LogoMark({ size = 44, className = "" }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Munira Resin Art logo"
    >
      <defs>
        <linearGradient id={`b${id}`} x1="12" y1="8" x2="52" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9fe3da" />
          <stop offset="0.45" stopColor="#17a398" />
          <stop offset="1" stopColor="#0c2c36" />
        </linearGradient>
        <linearGradient id={`g${id}`} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f8e7b0" />
          <stop offset="0.5" stopColor="#d4a64a" />
          <stop offset="1" stopColor="#b8862b" />
        </linearGradient>
        <clipPath id={`c${id}`}>
          <path d="M32 5C32 5 13 26 13 40a19 19 0 0 0 38 0C51 26 32 5 32 5Z" />
        </clipPath>
      </defs>
      <path d="M32 5C32 5 13 26 13 40a19 19 0 0 0 38 0C51 26 32 5 32 5Z" fill={`url(#b${id})`} />
      <g clipPath={`url(#c${id})`}>
        <path d="M6 38c8-7 14-7 22 0s14 7 22 0 10-5 14-3v30H6Z" fill="#fff" opacity="0.88" />
        <path d="M6 45c8-6 14-6 22 0s14 6 22 0 10-4 14-2v21H6Z" fill="#9fe3da" opacity="0.8" />
        <path d="M6 52c8-5 14-5 22 0s14 5 22 0 10-3 14-1v13H6Z" fill="#0c2c36" opacity="0.85" />
        <path d="M14 33c6-3 10-2 15 1s11 4 18-1" fill="none" stroke={`url(#g${id})`} strokeWidth="1.6" strokeLinecap="round" />
        <ellipse cx="25" cy="22" rx="3" ry="7" fill="#fff" opacity="0.35" transform="rotate(22 25 22)" />
      </g>
      <path
        d="M32 5C32 5 13 26 13 40a19 19 0 0 0 38 0C51 26 32 5 32 5Z"
        fill="none"
        stroke={`url(#g${id})`}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M52 8l1.8 4.6L58.4 14l-4.6 1.8L52 20.4l-1.8-4.6L45.6 14l4.6-1.4Z" fill={`url(#g${id})`} />
      <circle cx="9" cy="22" r="1.6" fill="#d4a64a" />
    </svg>
  );
}

export function Logo({
  tone = "light",
  size = 44,
  className = "",
}: {
  tone?: "light" | "dark";
  size?: number;
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <span className={`group inline-flex items-center gap-3 ${className}`}>
      <LogoMark
        size={size}
        className="shrink-0 transition-transform duration-700 group-hover:rotate-[8deg] group-hover:scale-110"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.65rem] font-semibold italic tracking-tight ${
            dark ? "text-pearl" : "text-ink"
          }`}
        >
          Munira
        </span>
        <span className="gold-text mt-1 text-[0.62rem] font-extrabold uppercase tracking-[0.42em]">
          Resin Art
        </span>
      </span>
    </span>
  );
}
