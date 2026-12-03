import Link from "next/link";

/** ShopBrain mark — brain glyph + wordmark, matches ad graphics */
export function Logo({ size = "md", href = "/" }: { size?: "sm" | "md" | "lg"; href?: string }) {
  const box = size === "sm" ? "h-8 w-8" : size === "lg" ? "h-12 w-12" : "h-10 w-10";
  const text = size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-lg";
  const icon = size === "sm" ? 16 : size === "lg" ? 26 : 20;

  const inner = (
    <span className="inline-flex items-center gap-2">
      <span
        className={`flex ${box} items-center justify-center rounded-xl bg-accent/15 ring-1 ring-accent/40`}
        aria-hidden
      >
        <svg width={icon} height={icon} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3c-2.2 0-4 1.5-4 3.4 0 .4 0 .8.1 1.1C6.4 8 5 9.7 5 11.7c0 1.3.6 2.5 1.5 3.3-.2.5-.3 1-.3 1.5 0 2.1 1.8 3.5 3.8 3.5.7 0 1.4-.2 2-.5.6.3 1.3.5 2 .5 2 0 3.8-1.4 3.8-3.5 0-.5-.1-1-.3-1.5.9-.8 1.5-2 1.5-3.3 0-2-1.4-3.7-3.1-4.2.1-.3.1-.7.1-1.1C16 4.5 14.2 3 12 3z"
            stroke="currentColor"
            className="text-accent"
            strokeWidth="1.5"
            fill="rgba(34,197,94,0.12)"
          />
          <circle cx="9.2" cy="11" r="0.9" fill="currentColor" className="text-accent" />
          <circle cx="14.8" cy="11" r="0.9" fill="currentColor" className="text-accent" />
          <path d="M9 14.2c.8.7 1.8 1 3 1s2.2-.3 3-1" stroke="currentColor" className="text-accent" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </span>
      <span className={`font-semibold tracking-tight ${text}`}>
        <span className="text-white">Shop</span>
        <span className="text-accent">Brain</span>
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center">
        {inner}
      </Link>
    );
  }
  return inner;
}

export function AppIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <span className={`flex items-center justify-center rounded-2xl bg-accent/15 ring-1 ring-accent/40 ${className}`}>
      <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3c-2.2 0-4 1.5-4 3.4 0 .4 0 .8.1 1.1C6.4 8 5 9.7 5 11.7c0 1.3.6 2.5 1.5 3.3-.2.5-.3 1-.3 1.5 0 2.1 1.8 3.5 3.8 3.5.7 0 1.4-.2 2-.5.6.3 1.3.5 2 .5 2 0 3.8-1.4 3.8-3.5 0-.5-.1-1-.3-1.5.9-.8 1.5-2 1.5-3.3 0-2-1.4-3.7-3.1-4.2.1-.3.1-.7.1-1.1C16 4.5 14.2 3 12 3z"
          stroke="currentColor"
          className="text-accent"
          strokeWidth="1.5"
          fill="rgba(34,197,94,0.15)"
        />
        <circle cx="9.2" cy="11" r="0.9" className="fill-accent" />
        <circle cx="14.8" cy="11" r="0.9" className="fill-accent" />
        <path d="M9 14.2c.8.7 1.8 1 3 1s2.2-.3 3-1" stroke="currentColor" className="text-accent" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    </span>
  );
}
