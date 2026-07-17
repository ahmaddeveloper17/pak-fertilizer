import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { ReviewsCarousel } from "@/components/site/reviews-carousel";
import { HeadingUnderline } from "@/components/site/svg/heading-underline";

export function AboutReviewsSection() {
  return (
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
              <HeadingUnderline className="ml-0 w-40 text-brand" />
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
  );
}
