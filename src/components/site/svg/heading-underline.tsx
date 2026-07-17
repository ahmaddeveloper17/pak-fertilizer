export function HeadingUnderline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 12"
      fill="none"
      className={`mx-auto mt-2 w-40 ${className ?? ""}`}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path
        d="M2 10C30 3 60 8 100 6C140 4 170 9 198 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.3"
      />
      <path
        d="M4 7C32 2 62 6 100 4C138 2 168 7 196 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M10 5C35 1 65 4 100 3C135 2 165 5 190 2"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}

export function HeadingUnderlineLight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 10"
      fill="none"
      className={`mx-auto mt-2 w-32 ${className ?? ""}`}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path
        d="M2 7C30 2 60 6 100 4C140 2 170 7 198 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.2"
      />
      <path
        d="M4 5C32 1 62 4 100 3C138 2 168 5 196 2"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.3"
      />
    </svg>
  );
}
