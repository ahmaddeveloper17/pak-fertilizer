import { Reveal } from "@/components/animations/reveal";
import { HeadingUnderlineLight } from "@/components/site/svg/heading-underline";

export function ProductsHeroSection() {
  return (
    <Reveal>
      <section className="bg-brand-deep py-16 text-white">
        <div className="mx-auto max-w-3xl px-4 py-8 text-center md:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-white/70">
            Catalogue &mdash; 2026 Season
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold md:text-5xl">
            Crop inputs, bred for Punjab&apos;s fields.
          </h1>
          <HeadingUnderlineLight className="text-white/40" />
          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            Fertilizers, insecticides, fungicides, herbicides and granules &mdash;
            sourced and stocked for Rabi wheat, Kharif cotton and orchard
            cycles across the province.
          </p>
        </div>
      </section>
    </Reveal>
  );
}
