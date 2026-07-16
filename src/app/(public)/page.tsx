import Link from "next/link";
import { ArrowRight, Search, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ProductCard,
  type PublicProduct,
} from "../../components/site/product-card";
import { connectDB } from "@/lib/mongodb";
import ProductModel from "@/models/Product";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import Image from "next/image";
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

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden">
        <Image
          src="/spraying.jpg"
          alt="Crop field at golden hour"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/40" />

        <div className="relative mx-auto flex w-full max-w-7xl items-center gap-12 px-4 md:px-6">
          {/* Left — text */}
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

            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/65">
              Fertilizers, insecticides, fungicides, herbicides and granules
              formulated for local crops and conditions — from Multan to every
              district we serve.
            </p>

            {/* Search — no overlap */}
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

          {/* Right — techagr image */}
          <Reveal
            className="hidden w-full max-w-md shrink-0 "
            y={40}
            duration={0.6}
            delay={0.2}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-md">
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

      {/* Stats */}
      <section className="border-b border-hairline-soft bg-canvas">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <StaggerContainer className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {trustStats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="text-center">
                  <p className="font-display text-3xl font-semibold text-ink md:text-4xl">
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-body-muted">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
            Shop by Category
          </h2>
          <Link
            href="/products"
            className="flex items-center gap-1 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
          >
            View all <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {PRODUCT_CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/products?category=${encodeURIComponent(category)}`}
              className="group rounded-md border border-hairline-soft bg-canvas p-5 text-center transition-all hover:border-brand/30 hover:shadow-sm"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-md bg-brand-warm transition-colors group-hover:bg-brand/10">
                <Sprout
                  className="h-6 w-6 text-body-muted transition-colors group-hover:text-brand"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-ink-soft">
                {category}
              </h3>
              <p className="mt-1 text-xs text-body-muted">Explore collection</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Our Products are Best for */}
      <section className="border-t border-hairline-soft bg-brand-warm/30">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
          <Reveal className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Best Uses
            </span>
            <h2 className="mt-4 font-display text-2xl font-semibold text-ink md:text-3xl">
              Our Products are Best for
            </h2>
            <p className="mt-2 text-sm text-body-muted">
              Formulated for the crops and conditions that matter most to
              Punjab&apos;s growers.
            </p>
          </Reveal>

          <StaggerContainer className="mt-10 cursor-pointer hidden flex-row justify-center md:flex">
            {[
              {
                crop: "Wheat",
                desc: "High-yield NPK blends for Rabi wheat cycles across south Punjab.",
                areas: "Multan, Bahawalpur, Sahiwal",
              },
              {
                crop: "Cotton",
                desc: "Specialized insecticide and fertilizer packs for Kharif cotton.",
                areas: "Rahim Yar Khan, Vehari, Lodhran",
              },
              {
                crop: "Sugarcane",
                desc: "Custom soil nutrition programs for sugarcane belt districts.",
                areas: "Jhang, Sargodha, Layyah",
              },
              {
                crop: "Rice",
                desc: "Basmati and IRRI-focused formulas for rice-growing zones.",
                areas: "Hafizabad, Gujranwala, Sheikhupura",
              },
              {
                crop: "Mango",
                desc: "Fruiting-stage nutrition and pest control for mango orchards.",
                areas: "Multan, Khanewal, Muzaffargarh",
              },
              {
                crop: "Vegetables",
                desc: "Balanced micronutrient mixes for tomato, chili, and potato.",
                areas: "All districts",
              },
            ].map((item, i) => (
              <StaggerItem key={item.crop}>
                <div
                  className={`group relative w-56 shrink-0 overflow-hidden rounded-md border border-hairline-soft bg-canvas shadow-sm transition-all duration-300 hover:z-10 hover:scale-110 hover:shadow-xl ${
                    i !== 0 ? "-ml-20" : ""
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-brand-warm">
                    <Image
                      src={
                        [
                          "/growth.jpg",
                          "/spraying.jpg",
                          "/fungiside.jpg",
                          "/happy-farmer.jpg",
                          "/bg-2.jpg",
                          "/npk.webp",
                        ][i]
                      }
                      alt={item.crop}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <h3 className="text-sm font-semibold text-ink-soft">
                      {item.crop}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-body-muted">
                      {item.desc}
                    </p>
                    <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.1em] text-brand">
                      {item.areas}
                    </p>
                  </div>
                  {/* Always-visible label when collapsed */}
                  <div className="absolute bottom-3 left-3 transition-opacity duration-300 group-hover:opacity-0">
                    <span className="rounded-sm bg-brand/80 px-2 py-0.5 text-[10px] font-semibold text-white">
                      {item.crop}
                    </span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Mobile grid fallback */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:hidden">
            {[
              {
                crop: "Wheat",
                desc: "High-yield NPK blends for Rabi wheat cycles across south Punjab.",
                areas: "Multan, Bahawalpur, Sahiwal",
              },
              {
                crop: "Cotton",
                desc: "Specialized insecticide and fertilizer packs for Kharif cotton.",
                areas: "Rahim Yar Khan, Vehari, Lodhran",
              },
              {
                crop: "Sugarcane",
                desc: "Custom soil nutrition programs for sugarcane belt districts.",
                areas: "Jhang, Sargodha, Layyah",
              },
              {
                crop: "Rice",
                desc: "Basmati and IRRI-focused formulas for rice-growing zones.",
                areas: "Hafizabad, Gujranwala, Sheikhupura",
              },
              {
                crop: "Mango",
                desc: "Fruiting-stage nutrition and pest control for mango orchards.",
                areas: "Multan, Khanewal, Muzaffargarh",
              },
              {
                crop: "Vegetables",
                desc: "Balanced micronutrient mixes for tomato, chili, and potato.",
                areas: "All districts",
              },
            ].map((item, i) => (
              <div key={item.crop}>
                <div className="overflow-hidden rounded-md border border-hairline-soft bg-canvas">
                  <div className="relative aspect-[4/3] overflow-hidden bg-brand-warm">
                    <Image
                      src={
                        [
                          "/growth.jpg",
                          "/spraying.jpg",
                          "/fungiside.jpg",
                          "/happy-farmer.jpg",
                          "/bg-2.jpg",
                          "/npk.webp",
                        ][i]
                      }
                      alt={item.crop}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-ink-soft">
                      {item.crop}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-body-muted">
                      {item.desc}
                    </p>
                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-brand">
                      {item.areas}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      {featured.length > 0 && (
        <section className="border-t border-hairline-soft bg-canvas">
          <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                Featured Products
              </h2>
            </Reveal>
            <StaggerContainer className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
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
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <div className="rounded-lg bg-brand-deep px-8 py-14 text-center text-white">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-white/70">
              Let&apos;s Grow Together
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
    </>
  );
}
