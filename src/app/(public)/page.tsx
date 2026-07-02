import Link from "next/link";
import { ArrowRight, Truck, Users } from "lucide-react";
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
export const dynamic = "force-dynamic";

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
const ACCENTS = ["#4F46E5", "#D97706", "#0F766E", "#14140F"];
const trustStats = [
  {
    icon: Sprout,
    label: "Product categories",
    value: `${PRODUCT_CATEGORIES.length}+`,
  },
  { icon: Users, label: "Growers served", value: "1,000+" },
  { icon: Truck, label: "Districts covered", value: "20+" },
  { icon: ShieldCheck, label: "Field-tested formulas", value: "100%" },
];

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  fertilizer: Sprout,
  insecticide: Bug,
  fungicide: ShieldCheck,
  herbicide: FlaskConical,
  granules: Package,
};

const CACCENTS = ["#4F46E5", "#D97706", "#0F766E", "#14140F"];

export function categoryIcon(category: string): LucideIcon {
  return CATEGORY_ICONS[category.trim().toLowerCase()] ?? Package;
}
export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-end overflow-hidden bg-[#14140F]">
        <Image
          src="/hero-img.jpg"
          alt="Crop field at golden hour"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative  text-center flex flex-col justify-center items-center w-full px-4 pb-16  md:px-6 md:pb-45">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-white/70">
            Trusted agri inputs since day one
          </p>

          <h1 className="mt-5 font-display text-4xl font-medium leading-[1.08] tracking-tight text-white md:text-6xl">
            Grow more, worry less.
          </h1>

          <p className="mt-5 max-w-md mx-auto text-[15px] leading-relaxed text-white/70">
            Fertilizers, insecticides, fungicides, herbicides and granules
            formulated for local crops and conditions — from Multan to every
            district we serve.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="bg-amber text-[#14140F] hover:bg-amber/90"
            >
              <Link href="/products">
                Browse Products <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              <Link href="/contact">Talk to Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className=" py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 md:grid-cols-4 md:px-6">
          {trustStats.map((stat, i) => {
            const Icon = stat.icon;
            const accent = ACCENTS[i % ACCENTS.length];

            return (
              <div
                key={stat.label}
                style={{ "--accent": accent } as React.CSSProperties}
                className="group relative overflow-hidden rounded-2xl border border-[#14140F]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--accent)]/30 hover:shadow-lg"
              >
                {/* Top Accent */}
                <span className="absolute left-0 top-0 h-1 w-0 bg-[color:var(--accent)] transition-all duration-300 group-hover:w-full" />

                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F6F6F3] transition-all duration-300 group-hover:bg-[color:var(--accent)]">
                    <Icon
                      className="h-5 w-5 text-[#14140F]/60 transition-colors duration-300 group-hover:text-white"
                      strokeWidth={2}
                    />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="font-mono text-2xl font-semibold text-[#14140F] transition-colors group-hover:text-[color:var(--accent)]">
                      {stat.value}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-wider text-[#6B6A63]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4  md:px-6">
        <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-medium text-[#14140F] md:text-3xl">
              Shop by Category
            </h2>
            <Link
              href="/products"
              className="text-sm text-[#6B6A63] transition-colors hover:text-[#14140F]"
            >
              View all products →
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg  sm:grid-cols-3 md:grid-cols-5">
            {PRODUCT_CATEGORIES.map((category, i) => {
              const Icon = categoryIcon(category);
              const accent = CACCENTS[i % ACCENTS.length];
              return (
                <Link
                  key={category}
                  href={`/products?category=${encodeURIComponent(category)}`}
                  style={{ "--accent": accent } as React.CSSProperties}
                  className="group relative overflow-hidden rounded-3xl border border-[#14140F]/10 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[color:var(--accent)]/30 hover:shadow-2xl"
                >
                  {/* Background Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--accent)]/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Animated Top Line */}
                  <div className="absolute left-0 top-0 h-1 w-0 bg-[color:var(--accent)] transition-all duration-500 group-hover:w-full" />

                  <div className="relative flex flex-col items-center text-center">
                    {/* Icon */}
                    <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F7F7F5] transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[color:var(--accent)]">
                      <Icon
                        className="h-7 w-7 text-[#14140F]/60 transition-colors duration-500 group-hover:text-white"
                        strokeWidth={1.8}
                      />

                      {/* Floating Ring */}
                      <span className="absolute inset-0 rounded-2xl border-2 border-[color:var(--accent)] opacity-0 scale-75 transition-all duration-500 group-hover:scale-125 group-hover:opacity-20" />
                    </div>

                    {/* Category */}
                    <h3 className="text-base font-semibold text-[#14140F] transition-colors duration-300 group-hover:text-[color:var(--accent)]">
                      {category}
                    </h3>

                    {/* Small Label */}
                    <p className="mt-2 text-xs text-[#14140F]/55">
                      Explore Collection
                    </p>

                    {/* Arrow */}
                    <div className="mt-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#14140F]/5 transition-all duration-500 group-hover:translate-x-1 group-hover:bg-[color:var(--accent)]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-[#14140F]/60 transition-colors duration-500 group-hover:text-white"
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
      </section>

      {/* Featured products */}
      {featured.length > 0 && (
        <section className="bg-[#ffffff] py-20">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <h2 className="font-display text-2xl font-medium text-[#14140F] md:text-3xl">
              Featured Products
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
              {featured.map((product, i) => (
                <div key={product._id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-[#14140F]/10 bg-[#14140F] px-8 py-12 text-center text-white shadow-xl">
          {/* Background Glow */}
          <div className="absolute -top-20 -left-20 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="absolute -right-20 -bottom-20 h-48 w-48 rounded-full bg-amber-500/10 blur-3xl" />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs font-medium uppercase tracking-[0.25em] text-white/70 backdrop-blur">
              Let's Grow Together
            </span>

            <h2 className="mt-5 font-display text-3xl font-semibold md:text-4xl">
              Ready for a Better Harvest?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-white/75">
              Whether you need fertilizer recommendations, bulk pricing, or
              expert crop guidance, our team is ready to help you choose the
              right products.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="rounded-xl bg-white px-8 text-[#14140F] transition-all duration-300 hover:scale-105 hover:bg-white"
              >
                <Link href="/contact">Get In Touch</Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-xl border-white/20 bg-transparent px-8 text-white hover:bg-white/10"
              >
                <Link href="/products">Browse Products</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
