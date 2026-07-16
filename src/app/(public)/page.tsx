import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ProductCard,
  type PublicProduct,
} from "../../components/site/product-card";
import { connectDB } from "@/lib/mongodb";
import ProductModel from "@/models/Product";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import Image from "next/image";
import {
  Sprout,
  Bug,
  ShieldCheck,
  FlaskConical,
  Package,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import { CountUp } from "@/components/animations/count-up";

async function getFeaturedProducts(): Promise<PublicProduct[]> {
  await connectDB();
  const products = await ProductModel.find({ featured: true }).limit(8).lean();
  return products.map((p) => ({
    _id: p._id.toString(),
    name: p.name,
    slug: p.slug,
    category: p.category,
    composition: p.composition,
    npk: p.npk,
    images: p.images ?? [],
    inStock: p.inStock,
    cropSuitability: p.cropSuitability,
  }));
}

interface TrustStat {
  label: string;
  value: number;
  suffix: string;
}

const trustStats: TrustStat[] = [
  {
    label: "Product categories",
    value: PRODUCT_CATEGORIES.length,
    suffix: "+",
  },
  { label: "Growers served", value: 1000, suffix: "+" },
  { label: "Districts covered", value: 20, suffix: "+" },
  { label: "Field-tested formulas", value: 100, suffix: "%" },
];

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  fertilizer: Sprout,
  insecticide: Bug,
  fungicide: ShieldCheck,
  herbicide: FlaskConical,
  granules: Package,
};

export function categoryIcon(category: string): LucideIcon {
  return CATEGORY_ICONS[category.trim().toLowerCase()] ?? Package;
}
export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-ink">
        {/* Furrow-line texture overlay */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0px, transparent 28px, rgba(255,255,255,0.03) 28px, rgba(255,255,255,0.03) 29px)",
          }}
        />

        <Image
          src="/hero-img.jpg"
          alt="Crop field at golden hour"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />

        {/* Rustic stamp badge */}
        <div
          aria-hidden
          className="absolute right-6 top-28 hidden h-28 w-28 rotate-6 items-center justify-center rounded-full border-2 border-dashed border-amber/50 md:flex"
        >
          <span className="-rotate-6 text-center font-display text-xs font-semibold uppercase leading-tight tracking-[0.15em] text-amber">
            Est.
            <br />
            Since
            <br />
            2012
          </span>
        </div>

        {/* Soil texture line at bottom */}
        <div
          aria-hidden
          className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-soil/40 via-soil to-soil/40"
        />

        <Reveal
          className="relative flex w-full flex-col items-center justify-center px-4 py-16 text-center md:py-24"
          y={40}
          duration={0.6}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-wheat/15 bg-wheat/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-wheat/70 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" />
            Trusted agri inputs since 2012
          </span>

          <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-7xl">
            Grow more,
            <span className="text-amber">Worry less.</span>
          </h1>

          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/65">
            Fertilizers, insecticides, fungicides, herbicides and granules
            formulated for local crops and conditions — from Multan to every
            district we serve.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-amber text-ink hover:bg-amber/90"
            >
              <Link href="/products">
                Browse Products <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-wheat/30 bg-transparent text-wheat hover:bg-wheat/10"
            >
              <Link href="/contact">Talk to Us</Link>
            </Button>
          </div>
        </Reveal>
      </section>

      {/* Barn tally — trust stats */}
      <section className="bg-wheat-dim/50 py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <StaggerContainer className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {trustStats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="group relative overflow-hidden rounded-2xl border border-forest/15 bg-forest text-wheat shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  {/* Wood grain texture */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-[0.04]"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(0deg, transparent 0px, transparent 3px, rgba(255,255,255,0.1) 3px, rgba(255,255,255,0.1) 4px)",
                    }}
                  />

                  {/* Rivets / nails */}
                  <span className="absolute left-2 top-2 h-2 w-2 rounded-full bg-amber/60" />
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-amber/60" />
                  <span className="absolute bottom-2 left-2 h-2 w-2 rounded-full bg-amber/60" />
                  <span className="absolute bottom-2 right-2 h-2 w-2 rounded-full bg-amber/60" />

                  {/* Tally marks decoration */}
                  <div
                    aria-hidden
                    className="absolute right-3 top-3 select-none text-right font-display text-[10px] font-bold leading-[1.1] tracking-[0.3em] text-wheat/10"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i}>{"/".repeat(5)}</div>
                    ))}
                  </div>

                  <div className="relative p-6 text-center">
                    <p className="font-display text-4xl font-bold tracking-tight text-amber">
                      <CountUp to={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-wheat/70">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-medium text-ink md:text-3xl">
            Shop by Category
          </h2>
          <Link
            href="/products"
            className="text-sm text-muted-foreground transition-colors hover:text-ink"
          >
            View all products →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {PRODUCT_CATEGORIES.map((category, i) => {
            const Icon = categoryIcon(category);
            const accents = [
              "forest",
              "leaf",
              "soil",
              "amber",
              "forest-light",
            ] as const;
            const accent = accents[i % accents.length];
            return (
              <Link
                key={category}
                href={`/products?category=${encodeURIComponent(category)}`}
                className={`group relative overflow-hidden rounded-2xl border-2 border-transparent bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl`}
                style={
                  {
                    "--accent": `var(--color-${accent})`,
                  } as React.CSSProperties
                }
              >
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--accent)]/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Animated Top Line */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-[color:var(--accent)] transition-all duration-500 group-hover:w-full" />

                <div className="relative flex flex-col items-center text-center">
                  {/* Icon */}
                  <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-wheat-dim transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[color:var(--accent)]">
                    <Icon
                      className="h-7 w-7 text-ink/60 transition-colors duration-500 group-hover:text-white"
                      strokeWidth={1.8}
                    />
                    <span className="absolute inset-0 rounded-2xl border-2 border-[color:var(--accent)] opacity-0 scale-75 transition-all duration-500 group-hover:scale-125 group-hover:opacity-20" />
                  </div>

                  <h3 className="text-base font-semibold text-ink transition-colors duration-300 group-hover:text-[color:var(--accent)]">
                    {category}
                  </h3>

                  <p className="mt-2 text-xs text-ink/55">
                    Explore Collection
                  </p>

                  <div className="mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-ink/5 transition-all duration-500 group-hover:translate-x-1 group-hover:bg-[color:var(--accent)]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-ink/60 transition-colors duration-500 group-hover:text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured products */}
      {featured.length > 0 && (
        <section className="bg-card py-20">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <Reveal>
              <h2 className="font-display text-2xl font-medium text-ink md:text-3xl">
                Featured Products
              </h2>
            </Reveal>
            <StaggerContainer className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
              {featured.map((product) => (
                <StaggerItem key={product._id}>
                  <ProductCard product={product} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* CTA */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
          <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-forest px-8 py-14 text-center text-wheat shadow-xl">
            {/* Soil line accent */}
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-soil/40 via-amber to-soil/40"
            />

            {/* Background Glow */}
            <div className="absolute -top-20 -left-20 h-48 w-48 rounded-full bg-leaf/10 blur-3xl" />
            <div className="absolute -right-20 -bottom-20 h-48 w-48 rounded-full bg-amber/10 blur-3xl" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-wheat/15 bg-wheat/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-wheat/70 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                Let&apos;s Grow Together
              </span>

              <h2 className="mt-5 font-display text-3xl font-semibold md:text-4xl">
                Ready for a Better Harvest?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-wheat/75">
                Whether you need fertilizer recommendations, bulk pricing, or
                expert crop guidance, our team is ready to help you choose the
                right products.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="rounded-xl bg-amber px-8 text-ink transition-all duration-300 hover:scale-105 hover:bg-amber/90"
                >
                  <Link href="/contact">Get In Touch</Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-xl border-wheat/20 bg-transparent px-8 text-wheat hover:bg-wheat/10"
                >
                  <Link href="/products">Browse Products</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
