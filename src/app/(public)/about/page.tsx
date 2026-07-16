import {
  ShieldCheck, Users, Truck, Sprout, Lightbulb, BadgeCheck, TrendingUp, Leaf,
  Target, Eye, FlaskConical, Award, Factory, Clock, HeartHandshake, BookOpen,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { CertificatesCarousel } from "@/components/site/certificates-carousel";
import data from "@/lib/aboutdata.json";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";

const iconMap: Record<string, LucideIcon> = {
  innovation: Lightbulb,
  quality: BadgeCheck,
  yield: TrendingUp,
  sustainability: Leaf,
};

const coreValueIcons = [ShieldCheck, Lightbulb, Leaf, HeartHandshake];

export default function AboutPage() {
  const d = data;

  return (
    <div>
      {/* Hero */}
      <Reveal>
        <section className="bg-forest py-16 text-wheat">
          <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-wheat/20 bg-wheat/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-wheat">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              About Us
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold">{d.hero.title}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-wheat/80">{d.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {d.hero.highlights.map((h) => {
                const Icon = iconMap[h.icon] ?? Sprout;
                return (
                  <span
                    key={h.title}
                    className="inline-flex items-center gap-1.5 rounded-full border border-wheat/15 bg-wheat/10 px-3.5 py-1.5 text-xs font-medium text-wheat/80"
                  >
                    <Icon className="size-3.5" />
                    {h.title}
                  </span>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* About Company */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber/20 bg-amber/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              {d.about.sectionTitle}
            </span>
          </div>
          <div className="mx-auto max-w-4xl space-y-4 text-center text-muted-foreground leading-relaxed">
            {d.about.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Mission + Vision */}
      <Reveal>
        <section className="bg-wheat-dim/50 py-16">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <StaggerContainer className="grid gap-6 md:grid-cols-2">
              <StaggerItem className="h-full">
                <Card className="h-full border-forest/10 shadow-sm">
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
                      <Target className="size-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink">{d.mission.sectionTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.mission.description}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
              <StaggerItem className="h-full">
                <Card className="h-full border-forest/10 shadow-sm">
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-amber/10 text-amber-dark">
                      <Eye className="size-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink">{d.vision.sectionTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.vision.description}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>
      </Reveal>

      {/* Core Values */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-leaf/20 bg-leaf/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
              {d.coreValues.sectionTitle}
            </span>
          </div>
          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {d.coreValues.values.map((v, i) => {
              const Icon = coreValueIcons[i % coreValueIcons.length];
              return (
                <StaggerItem key={v.title} className="h-full">
                  <Card className="h-full border-ink/10 shadow-sm">
                    <CardContent className="flex flex-1 flex-col items-center p-6 text-center">
                      <div className="flex size-12 items-center justify-center rounded-full bg-forest text-wheat">
                        <Icon className="size-5" />
                      </div>
                      <h3 className="mt-3 font-display font-semibold text-ink">{v.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{v.description}</p>
                    </CardContent>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </section>
      </Reveal>

      {/* Features / Why Choose Us */}
      <Reveal>
        <section className="bg-forest py-16 text-wheat">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-wheat/20 bg-wheat/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-wheat">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                {d.features.sectionTitle}
              </span>
            </div>
            <StaggerContainer className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {d.features.items.map((item) => (
                <StaggerItem key={item} className="h-full">
                  <div className="flex h-full items-center gap-3 rounded-xl border border-wheat/10 bg-wheat/5 p-4">
                    <BadgeCheck className="size-5 shrink-0 text-amber" />
                    <span className="text-sm font-medium text-wheat/90">{item}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      </Reveal>

      {/* Company Milestones */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber/20 bg-amber/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              {d.timeline.sectionTitle}
            </span>
          </div>
          <StaggerContainer className="space-y-6">
            {d.timeline.events.map((event, i) => (
              <StaggerItem key={i}>
                <div className="relative pl-8 before:absolute before:left-3 before:top-2 before:h-full before:w-0.5 before:bg-forest/20 last:before:hidden">
                  <div className="absolute left-0 top-1.5 flex size-6 items-center justify-center rounded-full border-2 border-forest bg-wheat">
                    <div className="size-2 rounded-full bg-forest" />
                  </div>
                  <div>
                    <span className="font-display text-sm font-semibold text-amber">{event.year}</span>
                    <h3 className="font-display text-base font-semibold text-ink">{event.title}</h3>
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
      </Reveal>

      {/* Our Strengths */}
      <Reveal>
        <section className="bg-wheat-dim/50 py-16">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-leaf/20 bg-leaf/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
                {d.strengths.sectionTitle}
              </span>
            </div>
            <StaggerContainer className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {d.strengths.items.map((item) => (
                <StaggerItem key={item} className="h-full">
                  <div className="flex h-full items-center gap-3 rounded-xl border border-ink/10 bg-card p-4 shadow-sm">
                    <Award className="size-5 shrink-0 text-amber" />
                    <span className="text-sm font-medium text-ink">{item}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      </Reveal>

      {/* Info sections: R&D, Quality, Technical, Manufacturing */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <StaggerContainer className="grid gap-6 md:grid-cols-2">
            <StaggerItem className="h-full">
              <InfoCard
                icon={FlaskConical}
                iconBg="bg-leaf/10 text-leaf"
                title={d.researchDevelopment.sectionTitle}
                paragraphs={d.researchDevelopment.description}
              />
            </StaggerItem>
            <StaggerItem className="h-full">
              <InfoCard
                icon={ShieldCheck}
                iconBg="bg-amber/10 text-amber-dark"
                title={d.quality.sectionTitle}
                paragraphs={d.quality.description}
              />
            </StaggerItem>
            <StaggerItem className="h-full">
              <InfoCard
                icon={Users}
                iconBg="bg-forest/10 text-forest"
                title={d.technicalSupport.sectionTitle}
                paragraphs={d.technicalSupport.description}
              />
            </StaggerItem>
            <StaggerItem className="h-full">
              <InfoCard
                icon={Factory}
                iconBg="bg-soil/10 text-soil-dark"
                title={d.manufacturing.sectionTitle}
                paragraphs={d.manufacturing.description}
              />
            </StaggerItem>
          </StaggerContainer>
        </section>
      </Reveal>

      {/* Patents + Philosophy */}
      <Reveal>
        <section className="bg-forest py-16 text-wheat">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <StaggerContainer className="grid gap-6 md:grid-cols-2">
              <StaggerItem className="h-full">
                <Card className="h-full border-wheat/10 bg-wheat/5 shadow-sm">
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-amber/20 text-amber">
                      <BookOpen className="size-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-wheat">{d.patents.sectionTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-wheat/70">{d.patents.description}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
              <StaggerItem className="h-full">
                <Card className="h-full border-wheat/10 bg-wheat/5 shadow-sm">
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-amber/20 text-amber">
                      <HeartHandshake className="size-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-wheat">{d.philosophy.sectionTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-wheat/70">{d.philosophy.description}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>
      </Reveal>

      {/* CTA */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16 text-center md:px-6">
          <h2 className="font-display text-2xl font-semibold text-ink">{d.callToAction.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">{d.callToAction.description}</p>
        </section>
      </Reveal>

      <CertificatesCarousel />
    </div>
  );
}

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
    <Card className="h-full border-ink/10 shadow-sm">
      <CardContent className="flex flex-1 flex-col p-6">
        <div className={`flex size-12 items-center justify-center rounded-xl ${iconBg}`}>
          <Icon className="size-6" />
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold text-ink">{title}</h3>
        <div className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
