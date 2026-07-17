import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import { TiltCard } from "@/components/animations/tilt-card";
import { HeadingUnderline } from "@/components/site/svg/heading-underline";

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

export function AboutTeamSection() {
  return (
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
            <HeadingUnderline className="text-brand" />
            <p className="mt-2 text-sm text-body-muted">
              The people behind your farm&apos;s success.
            </p>
          </Reveal>

          <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {teamMembers.map((member) => (
              <StaggerItem key={member.name}>
                <TiltCard>
                  <div className="group overflow-hidden rounded-md border border-hairline-soft bg-canvas transition-all hover:border-brand/20 hover:shadow-lg hover:-translate-y-1">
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
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </Reveal>
  );
}
