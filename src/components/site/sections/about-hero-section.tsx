import { Sprout, Lightbulb, BadgeCheck, TrendingUp, Leaf, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import data from "@/lib/aboutdata.json";
import { HeadingUnderlineLight } from "@/components/site/svg/heading-underline";

const iconMap: Record<string, LucideIcon> = {
  innovation: Lightbulb,
  quality: BadgeCheck,
  yield: TrendingUp,
  sustainability: Leaf,
};

export function AboutHeroSection() {
  return (
    <Reveal>
      <section className="bg-brand-deep py-16 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-white/70">
            About Us
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold">{data.hero.title}</h1>
          <HeadingUnderlineLight className="text-white/40 w-48" />
          <p className="mx-auto mt-4 max-w-2xl text-white/70">{data.hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {data.hero.highlights.map((h) => {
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
  );
}
