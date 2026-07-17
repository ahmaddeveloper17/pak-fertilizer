import { ShieldCheck, Lightbulb, Leaf, HeartHandshake, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import { SpotlightCard } from "@/components/animations/spotlight-card";
import data from "@/lib/aboutdata.json";

const coreValueIcons: LucideIcon[] = [ShieldCheck, Lightbulb, Leaf, HeartHandshake];

export function AboutCoreValuesSection() {
  return (
    <Reveal>
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            {data.coreValues.sectionTitle}
          </span>
        </div>
        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.coreValues.values.map((v, i) => {
            const Icon = coreValueIcons[i % coreValueIcons.length];
            return (
              <StaggerItem key={v.title} className="h-full">
                <SpotlightCard className="h-full">
                  <Card className="h-full text-center transition-shadow hover:shadow-lg">
                    <CardContent className="flex flex-1 flex-col items-center p-6">
                      <div className="flex size-12 items-center justify-center rounded-full bg-brand text-white transition-transform duration-300 hover:scale-110">
                        <Icon className="size-5" />
                      </div>
                      <h3 className="mt-3 font-display font-semibold text-ink-soft">{v.title}</h3>
                      <p className="mt-1 text-sm text-body-muted">{v.description}</p>
                    </CardContent>
                  </Card>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>
    </Reveal>
  );
}
