import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";
import { HeadingUnderlineLight } from "@/components/site/svg/heading-underline";

export function CTASection() {
  return (
    <Reveal>
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="rounded-lg bg-brand-deep px-8 py-14 text-center text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-white/70">
            Let&apos;s Grow Together
          </span>

          <h2 className="mt-5 font-display text-3xl font-semibold md:text-4xl">
              Ready for a Better Harvest?
            </h2>
            <HeadingUnderlineLight className="text-white/40 w-48" />

          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-white/75">
            Whether you need fertilizer recommendations, bulk pricing, or expert
            crop guidance, our team is ready to help you choose the right
            products.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-brand-yellow text-ink hover:bg-brand-yellow/90"
            >
              <Link href="/contact">Get In Touch</Link>
            </Button>

            <Link
              href="/products"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-capsule border border-white/20 bg-transparent px-6 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
