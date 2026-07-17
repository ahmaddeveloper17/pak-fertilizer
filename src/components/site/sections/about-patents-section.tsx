import { BookOpen, HeartHandshake } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import { TiltCard } from "@/components/animations/tilt-card";
import data from "@/lib/aboutdata.json";

export function AboutPatentsSection() {
  return (
    <Reveal>
      <section className="bg-brand-deep py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <StaggerContainer className="grid gap-6 md:grid-cols-2">
            <StaggerItem className="h-full">
              <TiltCard>
                <Card className="h-full border-white/10 bg-white/5 transition-shadow hover:shadow-lg">
                  <CardContent className="flex flex-1 flex-col p-6">
                  <div className="flex size-12 items-center justify-center rounded-md bg-brand-yellow/20 text-brand-yellow">
                    <BookOpen className="size-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{data.patents.sectionTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{data.patents.description}</p>
                </CardContent>
              </Card>
              </TiltCard>
            </StaggerItem>
            <StaggerItem className="h-full">
              <TiltCard>
                <Card className="h-full border-white/10 bg-white/5 transition-shadow hover:shadow-lg">
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="flex size-12 items-center justify-center rounded-md bg-brand-yellow/20 text-brand-yellow">
                      <HeartHandshake className="size-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">{data.philosophy.sectionTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{data.philosophy.description}</p>
                  </CardContent>
                </Card>
              </TiltCard>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>
    </Reveal>
  );
}
