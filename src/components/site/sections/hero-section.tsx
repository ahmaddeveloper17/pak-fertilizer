import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { FloatingLeaves } from "@/components/site/svg/floating-leaves";
import { HeadingUnderlineLight } from "@/components/site/svg/heading-underline";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden">
      <FloatingLeaves />
      <Image
        src="/crops.jpg"
        alt="Crop field at golden hour"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/40" />

      <div className="relative mx-auto flex w-full max-w-7xl items-center gap-12 px-4 md:px-6">
        <Reveal
          className="flex w-full max-w-xl flex-col py-16 md:py-24"
          y={40}
          duration={0.6}
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-white/70 backdrop-blur">
            Trusted agri inputs since 2012
          </span>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-7xl">
            Grow more,
            <span className="text-brand-yellow">Worry less.</span>
          </h1>
          <HeadingUnderlineLight className="ml-0 w-48 text-brand-yellow" />

          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/65">
            Fertilizers, insecticides, fungicides, herbicides and granules
            formulated for local crops and conditions — from Multan to every
            district we serve.
          </p>

          <div className="mt-8 flex w-full max-w-lg flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mute-soft" />
              <input
                type="text"
                placeholder="Search products..."
                className="h-12 w-full rounded-full border border-white/20 bg-white/10 pl-10 pr-4 text-sm text-white placeholder:text-white/40 backdrop-blur outline-none focus-visible:border-brand"
              />
            </div>
            <Button
              asChild
              size="lg"
              className="h-12 shrink-0 bg-brand-yellow text-ink hover:bg-brand-yellow/90"
            >
              <Link href="/products">
                Search <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {PRODUCT_CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={`/products?category=${encodeURIComponent(cat)}`}
                className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-white/70 backdrop-blur transition-colors hover:bg-white/20"
              >
                {cat}
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal
          className="hidden w-full max-w-md shrink-0 lg:block"
          y={40}
          duration={0.6}
          delay={0.2}
        >
          <div className="relative aspect-[4/5] hidden overflow-hidden rounded-md">
            <Image
              src="/techagr.jpg"
              alt="Agricultural technology"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
                Technology Driven
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                Precision agriculture for modern farms
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
