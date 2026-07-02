"use client";

type NutrientRingProps = {
  n?: number | null;
  p?: number | null;
  k?: number | null;
  size?: number;
};

// Draws three proportional arcs (N / P / K) around a ring — the site's
// signature visual motif, used on product cards and detail pages.
export function NutrientRing({ n, p, k, size = 56 }: NutrientRingProps) {
  const values = [
    { label: "N", value: n ?? 0, color: "#4A6741" },
    { label: "P", value: p ?? 0, color: "#D98E2C" },
    { label: "K", value: k ?? 0, color: "#8C5A3C" },
  ];
  const total = values.reduce((sum, v) => sum + v.value, 0);

  const radius = size / 2 - 5;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  let offset = 0;
  const segments = values.map((v) => {
    const fraction = total > 0 ? v.value / total : 0;
    const dash = fraction * circumference;
    const seg = { ...v, dash, offset };
    offset += dash;
    return seg;
  });

  if (total === 0) {
    return (
      <div
        className="flex items-center justify-center rounded-full border-2 border-dashed border-border text-[9px] text-muted-foreground"
        style={{ width: size, height: size }}
      >
        N/A
      </div>
    );
  }

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="var(--color-wheat-dim)"
          strokeWidth={5}
        />
        {segments.map((seg) =>
          seg.dash > 0 ? (
            <circle
              key={seg.label}
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={5}
              strokeDasharray={`${seg.dash} ${circumference - seg.dash}`}
              strokeDashoffset={-seg.offset}
              strokeLinecap="butt"
            />
          ) : null
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="font-mono text-[9px] font-semibold text-ink">
          {n ?? "–"}-{p ?? "–"}-{k ?? "–"}
        </span>
      </div>
    </div>
  );
}
