import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import data from "@/lib/aboutdata.json";

export function AboutMilestonesSection() {
  return (
    <Reveal>
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-yellow">
            {data.timeline.sectionTitle}
          </span>
        </div>
        <StaggerContainer className="space-y-6">
          {data.timeline.events.map((event, i) => (
            <StaggerItem key={i}>
              <div className="relative pl-8 before:absolute before:left-3 before:top-2 before:h-full before:w-0.5 before:bg-brand/20 last:before:hidden">
                <div className="absolute left-0 top-1.5 flex size-6 items-center justify-center rounded-full border-2 border-brand bg-canvas">
                  <div className="size-2 rounded-full bg-brand" />
                </div>
                <div>
                  <span className="text-sm font-semibold text-brand">{event.year}</span>
                  <h3 className="font-display text-base font-semibold text-ink-soft">{event.title}</h3>
                  <p className="text-sm text-body-muted">{event.description}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </Reveal>
  );
}
