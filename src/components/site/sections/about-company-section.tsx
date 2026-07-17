import Image from "next/image";
import { Target, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import { TiltCard } from "@/components/animations/tilt-card";
import { LeafPattern } from "@/components/site/svg/bg-pattern";
import data from "@/lib/aboutdata.json";

export function AboutCompanySection() {
  return (
    <>
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              {data.about.sectionTitle}
            </span>
          </div>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="space-y-4 leading-relaxed text-body-muted">
              {data.about.description.map((p, i) => (
                <p key={i} className="text-[15px]">{p}</p>
              ))}
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-md">
              <Image
                src="/growth.jpg"
                alt="Crop growth"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="relative bg-brand-warm/50 py-16">
          <LeafPattern className="text-brand" />
          <div className="relative mx-auto max-w-6xl px-4 md:px-6">
            <StaggerContainer className="grid gap-6 md:grid-cols-2">
              <StaggerItem className="h-full">
                <TiltCard>
                  <Card className="h-full transition-shadow hover:shadow-md">
                    <CardContent className="flex flex-1 flex-col p-6">
                      <div className="flex size-12 items-center justify-center rounded-md bg-brand/10 text-brand">
                        <Target className="size-6" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-ink-soft">{data.mission.sectionTitle}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-body-muted">{data.mission.description}</p>
                    </CardContent>
                  </Card>
                </TiltCard>
              </StaggerItem>
              <StaggerItem className="h-full">
                <TiltCard>
                  <Card className="h-full transition-shadow hover:shadow-md">
                    <CardContent className="flex flex-1 flex-col p-6">
                      <div className="flex size-12 items-center justify-center rounded-md bg-brand-yellow/20 text-brand-yellow">
                        <Eye className="size-6" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-ink-soft">{data.vision.sectionTitle}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-body-muted">{data.vision.description}</p>
                    </CardContent>
                  </Card>
                </TiltCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>
      </Reveal>
    </>
  );
}
