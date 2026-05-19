import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="TopGEO.ai home"
    >
      <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-xl bg-grad-primary shadow-glow">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4 text-white"
          aria-hidden
        >
          <path
            d="M3 12c3-7 15-7 18 0M6 12c2-4 10-4 12 0M9 12c1-2 5-2 6 0"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
        </svg>
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        TopGEO<span className="text-brand-secondary">.ai</span>
      </span>
    </Link>
  );
}
