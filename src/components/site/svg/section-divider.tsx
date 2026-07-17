export function SectionDivider({ className }: { className?: string }) {
  return (
    <div className={`-mt-px overflow-hidden leading-[0] ${className ?? ""}`}>
      <svg
        viewBox="0 0 1440 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[30px] w-full md:h-[60px]"
        preserveAspectRatio="none"
      >
        <path
          d="M0 30C240 60 480 0 720 30C960 60 1200 0 1440 30V60H0V30Z"
          fill="currentColor"
          className="text-canvas"
        />
      </svg>
    </div>
  );
}

export function SectionDividerFlip({ className }: { className?: string }) {
  return (
    <div className={`-mt-px overflow-hidden leading-[0] ${className ?? ""}`}>
      <svg
        viewBox="0 0 1440 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[30px] w-full md:h-[60px]"
        preserveAspectRatio="none"
      >
        <path
          d="M1440 30C1200 0 960 60 720 30C480 0 240 60 0 30V0H1440V30Z"
          fill="currentColor"
          className="text-canvas"
        />
      </svg>
    </div>
  );
}
