export function LeafPattern({ className }: { className?: string }) {
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ""}`}>
      <defs>
        <pattern
          id="leaf-pattern"
          x="0"
          y="0"
          width="60"
          height="60"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M30 10C30 10 22 16 22 22C22 26.418 25.582 30 30 30C34.418 30 38 26.418 38 22C38 16 30 10 30 10Z"
            fill="currentColor"
            opacity="0.04"
          />
          <path
            d="M30 14C30 14 26 18 26 22C26 24.209 27.791 26 30 26C32.209 26 34 24.209 34 22C34 18 30 14 30 14Z"
            fill="currentColor"
            opacity="0.06"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#leaf-pattern)" />
    </svg>
  );
}

export function GrainPattern({ className }: { className?: string }) {
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ""}`}>
      <defs>
        <pattern
          id="grain-pattern"
          x="0"
          y="0"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="8"
            y1="20"
            x2="32"
            y2="20"
            stroke="currentColor"
            strokeWidth="0.8"
            opacity="0.04"
            strokeLinecap="round"
          />
          <line
            x1="20"
            y1="8"
            x2="20"
            y2="32"
            stroke="currentColor"
            strokeWidth="0.8"
            opacity="0.04"
            strokeLinecap="round"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grain-pattern)" />
    </svg>
  );
}
