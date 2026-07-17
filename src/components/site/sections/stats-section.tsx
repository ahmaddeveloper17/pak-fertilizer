import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import { CountUp } from "@/components/animations/count-up";
import { PRODUCT_CATEGORIES } from "@/lib/constants";

interface TrustStat {
  label: string;
  value: number;
  suffix: string;
}

const trustStats: TrustStat[] = [
  { label: "Product categories", value: PRODUCT_CATEGORIES.length, suffix: "+" },
  { label: "Growers served", value: 1000, suffix: "+" },
  { label: "Districts covered", value: 20, suffix: "+" },
  { label: "Field-tested formulas", value: 100, suffix: "%" },
];

export function StatsSection() {
  return (
    <section className="border-b border-hairline-soft bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <StaggerContainer className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {trustStats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="text-center">
                <p className="font-display text-3xl font-semibold text-ink md:text-4xl">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm text-body-muted">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
