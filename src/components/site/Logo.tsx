/**
 * Logo — VaultDesk wordmark with an inscriptional Roman capital V.
 * The V is drawn as a path (rather than font text) so it looks identical everywhere.
 * The same mark is used as the browser tab icon in public/favicon.svg.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden>
        <rect width="64" height="64" rx="12" className="fill-primary" />
        {/* Flared terminals give the V its carved, Roman-letter silhouette. */}
        <path
          d="M13 14h17v5h-4l7 27 7-27h-4v-5h15v5h-3L39 52h-12L11 19h-3v-5h5Z"
          className="fill-primary-foreground"
        />
      </svg>
      <span className="font-display text-xl tracking-tight">VaultDesk</span>
    </span>
  );
}
