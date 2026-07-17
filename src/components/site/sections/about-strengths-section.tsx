import Image from "next/image";
import { Award } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import data from "@/lib/aboutdata.json";

export function AboutStrengthsSection() {
  return (
    <Reveal>
      <section className="bg-brand-warm/50 py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              {data.strengths.sectionTitle}
            </span>
          </div>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <StaggerContainer className="grid gap-3 sm:grid-cols-2">
              {data.strengths.items.map((item) => (
                <StaggerItem key={item}>
                  <div className="flex items-center gap-3 rounded-md border border-hairline-soft bg-canvas p-4">
                    <Award className="size-5 shrink-0 text-brand" />
                    <span className="text-sm font-medium text-body">{item}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
            <div className="relative aspect-[4/3] overflow-hidden rounded-md">
              <Image
                src="/fungiside.jpg"
                alt="Fungicide application"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
