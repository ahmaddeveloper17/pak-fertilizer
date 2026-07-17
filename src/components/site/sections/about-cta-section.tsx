import { Reveal } from "@/components/animations/reveal";
import { CertificatesCarousel } from "@/components/site/certificates-carousel";
import { HeadingUnderline } from "@/components/site/svg/heading-underline";
import data from "@/lib/aboutdata.json";

export function AboutCTASection() {
  return (
    <>
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-16 text-center md:px-6">
          <h2 className="font-display text-2xl font-semibold text-ink-soft">{data.callToAction.title}</h2>
          <HeadingUnderline className="text-brand" />
          <p className="mx-auto mt-3 max-w-2xl text-body-muted">{data.callToAction.description}</p>
        </section>
      </Reveal>
      <CertificatesCarousel />
    </>
  );
}
