export function HiCharacter() {
  return (
    <svg viewBox="0 0 64 76" aria-hidden="true">
      <defs>
        <linearGradient id="hiBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#818cf8" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>

      {/* Hi! pill */}
      <rect
        x="14"
        y="2"
        width="36"
        height="18"
        rx="9"
        fill="var(--color-card-bg)"
        stroke="var(--color-card-border)"
      />
      <text
        x="32"
        y="15"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="11"
        fontWeight="700"
        fill="var(--color-accent)"
      >
        Hi!
      </text>

      {/* body */}
      <ellipse cx="32" cy="52" rx="21" ry="19" fill="url(#hiBody)" />

      {/* face */}
      <circle cx="26" cy="48" r="2.6" fill="#1e1b4b" />
      <circle cx="38" cy="48" r="2.6" fill="#1e1b4b" />
      <path
        d="M28 55 Q32 60 36 55"
        stroke="#1e1b4b"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="20" cy="53" r="3.2" fill="#f472b6" opacity="0.6" />
      <circle cx="44" cy="53" r="3.2" fill="#f472b6" opacity="0.6" />

      {/* waving arm */}
      <g>
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="-16 42 50; 14 42 50; -16 42 50"
          dur="0.8s"
          repeatCount="indefinite"
        />
        <path
          d="M42 50 Q55 42 52 28"
          stroke="#4338ca"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="52" cy="26" r="5.5" fill="#fbbf24" />
      </g>
    </svg>
  )
}
