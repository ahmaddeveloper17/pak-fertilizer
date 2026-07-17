import { FlaskConical, ShieldCheck, Users, Factory, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import { TiltCard } from "@/components/animations/tilt-card";
import { GrainPattern } from "@/components/site/svg/bg-pattern";
import data from "@/lib/aboutdata.json";

function InfoCard({
  icon: Icon,
  iconBg,
  title,
  paragraphs,
}: {
  icon: LucideIcon;
  iconBg: string;
  title: string;
  paragraphs: string[];
}) {
  return (
    <TiltCard>
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardContent className="flex flex-1 flex-col p-6">
          <div className={`flex size-12 items-center justify-center rounded-md ${iconBg}`}>
            <Icon className="size-6" />
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold text-ink-soft">{title}</h3>
          <div className="mt-2 space-y-2 text-sm leading-relaxed text-body-muted">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </CardContent>
      </Card>
    </TiltCard>
  );
}

export function AboutInfoCardsSection() {
  return (
    <Reveal>
      <section className="relative mx-auto max-w-6xl px-4 py-16 md:px-6">
        <GrainPattern className="text-brand" />
        <StaggerContainer className="relative grid gap-6 md:grid-cols-2">
          <StaggerItem className="h-full">
            <InfoCard
              icon={FlaskConical}
              iconBg="bg-brand/10 text-brand"
              title={data.researchDevelopment.sectionTitle}
              paragraphs={data.researchDevelopment.description}
            />
          </StaggerItem>
          <StaggerItem className="h-full">
            <InfoCard
              icon={ShieldCheck}
              iconBg="bg-brand-yellow/20 text-brand-yellow"
              title={data.quality.sectionTitle}
              paragraphs={data.quality.description}
            />
          </StaggerItem>
          <StaggerItem className="h-full">
            <InfoCard
              icon={Users}
              iconBg="bg-brand/10 text-brand"
              title={data.technicalSupport.sectionTitle}
              paragraphs={data.technicalSupport.description}
            />
          </StaggerItem>
          <StaggerItem className="h-full">
            <InfoCard
              icon={Factory}
              iconBg="bg-brand-warm text-body"
              title={data.manufacturing.sectionTitle}
              paragraphs={data.manufacturing.description}
            />
          </StaggerItem>
        </StaggerContainer>
      </section>
    </Reveal>
  );
}
