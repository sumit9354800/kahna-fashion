/** Small peacock-feather motif – brand icon & section divider. Pure SVG, ~1 KB. */
export function PeacockFeather({ className = "h-6 w-6", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 32 64" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {/* stem */}
      <path d="M16 63 C15 48 15 34 16 22" stroke="#8A6A24" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      {/* barbs */}
      <g stroke="#0F6E6B" strokeWidth="0.9" strokeLinecap="round" opacity=".75">
        {[30, 36, 42, 48, 54].map((y) => (
          <g key={y}>
            <path d={`M15.6 ${y} Q10 ${y - 4} 6 ${y - 9}`} fill="none" />
            <path d={`M16.4 ${y} Q22 ${y - 4} 26 ${y - 9}`} fill="none" />
          </g>
        ))}
      </g>
      {/* eye */}
      <ellipse cx="16" cy="14" rx="11" ry="13" fill="#0F6E6B" />
      <ellipse cx="16" cy="15" rx="8" ry="9.5" fill="#C9A04A" />
      <ellipse cx="16" cy="16" rx="5.2" ry="6.2" fill="#13525F" />
      <ellipse cx="16" cy="17" rx="2.8" ry="3.4" fill="#1C2A4A" />
    </svg>
  );
}

/** Thin gold line with a feather in the middle. */
export function FeatherDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold md:w-20" />
      <PeacockFeather className="h-6 w-3 rotate-90" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold md:w-20" />
    </div>
  );
}
