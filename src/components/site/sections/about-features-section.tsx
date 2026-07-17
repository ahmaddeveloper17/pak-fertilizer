import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import data from "@/lib/aboutdata.json";

export function AboutFeaturesSection() {
  return (
    <Reveal>
      <section className="bg-brand-deep py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              {data.features.sectionTitle}
            </span>
          </div>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <StaggerContainer className="grid gap-3">
              {data.features.items.map((item) => (
                <StaggerItem key={item}>
                  <div className="flex items-center gap-3 rounded-md border border-white/10 bg-white/5 p-4">
                    <BadgeCheck className="size-5 shrink-0 text-brand-yellow" />
                    <span className="text-sm font-medium text-white/90">{item}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
            <div className="relative aspect-[4/3] overflow-hidden rounded-md">
              <Image
                src="/spraying.jpg"
                alt="Crop spraying"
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
