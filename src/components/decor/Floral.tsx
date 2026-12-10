interface FloralProps {
  className?: string;
  variant?: 'corner' | 'divider';
}

/** Hand-built SVG floral ornament in champagne gold. */
export function Floral({ className = '', variant = 'corner' }: FloralProps) {
  if (variant === 'divider') {
    return (
      <svg viewBox="0 0 240 24" className={className} aria-hidden="true" fill="none">
        <path d="M0 12 H90" stroke="#c9a862" strokeWidth="0.8" />
        <path d="M150 12 H240" stroke="#c9a862" strokeWidth="0.8" />
        <path
          d="M120 4 C126 10 126 14 120 20 C114 14 114 10 120 4Z"
          fill="#dcc08a"
        />
        <circle cx="104" cy="12" r="2" fill="#c9a862" />
        <circle cx="136" cy="12" r="2" fill="#c9a862" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" fill="none">
      <g stroke="#c9a862" strokeWidth="0.9" opacity="0.8">
        <path d="M10 190 C60 150 90 110 120 60 C140 30 170 15 195 10" />
        <path d="M40 180 C70 160 80 140 92 120" />
      </g>
      <g fill="#f6d3da" opacity="0.85">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="120"
            cy="60"
            rx="11"
            ry="22"
            transform={`rotate(${deg} 120 60) translate(0 -14)`}
          />
        ))}
      </g>
      <circle cx="120" cy="60" r="8" fill="#dcc08a" />
      <g fill="#eeb4c0" opacity="0.7">
        <ellipse cx="62" cy="150" rx="9" ry="16" transform="rotate(-35 62 150)" />
        <ellipse cx="164" cy="28" rx="8" ry="14" transform="rotate(40 164 28)" />
      </g>
    </svg>
  );
}
