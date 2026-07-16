import Image from "next/image";
import {
  ShieldCheck, Users, Sprout, Lightbulb, BadgeCheck, TrendingUp, Leaf,
  Target, Eye, FlaskConical, Award, Factory, HeartHandshake, BookOpen,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { CertificatesCarousel } from "@/components/site/certificates-carousel";
import { ReviewsCarousel } from "@/components/site/reviews-carousel";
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

const teamMembers = [
  {
    name: "Ahmad Raza",
    role: "Chief Agronomist",
    desc: "15+ years in crop nutrition and soil science",
    image: "/happy-farmer.jpg",
  },
  {
    name: "Fatima Tariq",
    role: "Head of Operations",
    desc: "Supply chain & distribution across Punjab",
    image: "/growth.jpg",
  },
  {
    name: "Usman Khalid",
    role: "Technical Lead",
    desc: "Product development & field trials specialist",
    image: "/spraying.jpg",
  },
];

export default function AboutPage() {
  const d = data;

  return (
    <div>
      {/* Hero */}
      <Reveal>
        <section className="bg-brand-deep py-16 text-white">
          <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-white/70">
              About Us
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold">{d.hero.title}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-white/70">{d.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {d.hero.highlights.map((h) => {
                const Icon = iconMap[h.icon] ?? Sprout;
                return (
                  <span
                    key={h.title}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/70"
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

      {/* About Company — text + image */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              {d.about.sectionTitle}
            </span>
          </div>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="space-y-4 leading-relaxed text-body-muted">
              {d.about.description.map((p, i) => (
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

      {/* Mission + Vision */}
      <Reveal>
        <section className="bg-brand-warm/50 py-16">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <StaggerContainer className="grid gap-6 md:grid-cols-2">
              <StaggerItem className="h-full">
                <Card className="h-full">
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="flex size-12 items-center justify-center rounded-md bg-brand/10 text-brand">
                      <Target className="size-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink-soft">{d.mission.sectionTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body-muted">{d.mission.description}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
              <StaggerItem className="h-full">
                <Card className="h-full">
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="flex size-12 items-center justify-center rounded-md bg-brand-yellow/20 text-brand-yellow">
                      <Eye className="size-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink-soft">{d.vision.sectionTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body-muted">{d.vision.description}</p>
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
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              {d.coreValues.sectionTitle}
            </span>
          </div>
          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {d.coreValues.values.map((v, i) => {
              const Icon = coreValueIcons[i % coreValueIcons.length];
              return (
                <StaggerItem key={v.title} className="h-full">
                  <Card className="h-full text-center">
                    <CardContent className="flex flex-1 flex-col items-center p-6">
                      <div className="flex size-12 items-center justify-center rounded-full bg-brand text-white">
                        <Icon className="size-5" />
                      </div>
                      <h3 className="mt-3 font-display font-semibold text-ink-soft">{v.title}</h3>
                      <p className="mt-1 text-sm text-body-muted">{v.description}</p>
                    </CardContent>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </section>
      </Reveal>

      {/* Features — image + text grid */}
      <Reveal>
        <section className="bg-brand-deep py-16 text-white">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                {d.features.sectionTitle}
              </span>
            </div>
            <div className="grid items-center gap-10 md:grid-cols-2">
              <StaggerContainer className="grid gap-3">
                {d.features.items.map((item) => (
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

      {/* Company Milestones */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-yellow">
              {d.timeline.sectionTitle}
            </span>
          </div>
          <StaggerContainer className="space-y-6">
            {d.timeline.events.map((event, i) => (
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

      {/* Our Strengths — image right */}
      <Reveal>
        <section className="bg-brand-warm/50 py-16">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                {d.strengths.sectionTitle}
              </span>
            </div>
            <div className="grid items-center gap-10 md:grid-cols-2">
              <StaggerContainer className="grid gap-3 sm:grid-cols-2">
                {d.strengths.items.map((item) => (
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

      {/* Info sections: R&D, Quality, Technical, Manufacturing */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <StaggerContainer className="grid gap-6 md:grid-cols-2">
            <StaggerItem className="h-full">
              <InfoCard
                icon={FlaskConical}
                iconBg="bg-brand/10 text-brand"
                title={d.researchDevelopment.sectionTitle}
                paragraphs={d.researchDevelopment.description}
              />
            </StaggerItem>
            <StaggerItem className="h-full">
              <InfoCard
                icon={ShieldCheck}
                iconBg="bg-brand-yellow/20 text-brand-yellow"
                title={d.quality.sectionTitle}
                paragraphs={d.quality.description}
              />
            </StaggerItem>
            <StaggerItem className="h-full">
              <InfoCard
                icon={Users}
                iconBg="bg-brand/10 text-brand"
                title={d.technicalSupport.sectionTitle}
                paragraphs={d.technicalSupport.description}
              />
            </StaggerItem>
            <StaggerItem className="h-full">
              <InfoCard
                icon={Factory}
                iconBg="bg-brand-warm text-body"
                title={d.manufacturing.sectionTitle}
                paragraphs={d.manufacturing.description}
              />
            </StaggerItem>
          </StaggerContainer>
        </section>
      </Reveal>

      {/* Patents + Philosophy */}
      <Reveal>
        <section className="bg-brand-deep py-16 text-white">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <StaggerContainer className="grid gap-6 md:grid-cols-2">
              <StaggerItem className="h-full">
                <Card className="h-full border-white/10 bg-white/5">
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="flex size-12 items-center justify-center rounded-md bg-brand-yellow/20 text-brand-yellow">
                      <BookOpen className="size-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">{d.patents.sectionTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{d.patents.description}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
              <StaggerItem className="h-full">
                <Card className="h-full border-white/10 bg-white/5">
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="flex size-12 items-center justify-center rounded-md bg-brand-yellow/20 text-brand-yellow">
                      <HeartHandshake className="size-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">{d.philosophy.sectionTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{d.philosophy.description}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>
      </Reveal>

      {/* Reviews */}
      <Reveal>
        <section className="border-t border-b border-hairline-soft bg-brand-warm/30">
          <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <Reveal>
                <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                  <Image
                    src="/happy-farmer.jpg"
                    alt="Happy farmer"
                    fill
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                  What Our Growers Say
                </h2>
                <p className="mt-2 text-sm text-body-muted">
                  Real feedback from farmers and growers across Punjab.
                </p>
                <div className="mt-6">
                  <ReviewsCarousel />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Our Team */}
      <Reveal>
        <section className="border-t border-b border-hairline-soft bg-brand-warm/50">
          <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
            <Reveal className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                Our Team
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold text-ink md:text-3xl">
                Meet the Experts
              </h2>
              <p className="mt-2 text-sm text-body-muted">
                The people behind your farm&apos;s success.
              </p>
            </Reveal>

            <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {teamMembers.map((member) => (
                <StaggerItem key={member.name}>
                  <div className="group overflow-hidden rounded-md border border-hairline-soft bg-canvas transition-all hover:border-brand/20 hover:shadow-sm">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-semibold text-ink-soft">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-brand">
                        {member.role}
                      </p>
                      <p className="mt-1.5 text-xs text-body-muted">{member.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      </Reveal>

      {/* CTA */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16 text-center md:px-6">
          <h2 className="font-display text-2xl font-semibold text-ink-soft">{d.callToAction.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-body-muted">{d.callToAction.description}</p>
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
    <Card className="h-full">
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
  );
}
