import { Suspense } from "react";
import { Sprout, Bug, Droplet, Scissors, Package } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import ProductModel from "@/models/Product";
import { ProductsBrowser } from "@/components/site/products-browser";
import type { PublicProduct } from "@/components/site/product-card";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";



async function getAllProducts(): Promise<PublicProduct[]> {
  await connectDB();
  const products = await ProductModel.find().sort({ createdAt: -1 }).lean();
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

// Warehouse-style index: two-letter codes the way agri-input stock
// sheets actually tag categories, rather than decorative pill badges.
const LEDGER = [
  { code: "FE", label: "Fertilizer", icon: Sprout },
  { code: "IN", label: "Insecticide", icon: Bug },
  { code: "FU", label: "Fungicide", icon: Droplet },
  { code: "HE", label: "Herbicide", icon: Scissors },
  { code: "GR", label: "Granules", icon: Package },
];

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <section>
      {/* Hero */}
      <Reveal>
        <section className="bg-forest py-16 text-wheat">
          <div className="mx-auto max-w-3xl px-4 py-8 text-center md:px-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-wheat/20 bg-wheat/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-wheat">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              Catalogue &mdash; 2026 Season
            </span>

            <h1 className="mt-5 font-display text-4xl font-semibold md:text-5xl">
              Crop inputs, bred for Punjab&apos;s fields.
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-wheat/80">
              Fertilizers, insecticides, fungicides, herbicides and granules &mdash;
              sourced and stocked for Rabi wheat, Kharif cotton and orchard
              cycles across the province.
            </p>
          </div>
        </section>
      </Reveal>

      {/* Ledger + Products */}
      <section className="bg-wheat">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
          <Reveal>
            <div className="mb-10">
              <div className="mx-auto max-w-md border border-ink/15 bg-wheat-dim">
                <div className="flex items-center justify-between border-b border-ink/15 px-5 py-3">
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Index
                  </span>
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {LEDGER.length.toString().padStart(2, "0")} lines
                  </span>
                </div>
                <ul>
                  {LEDGER.map(({ code, label, icon: Icon }, i) => (
                    <li
                      key={code}
                      className={`flex items-center gap-4 px-5 py-3.5 ${
                        i !== LEDGER.length - 1 ? "border-b border-ink/10" : ""
                      }`}
                    >
                      <span className="w-6 font-display text-xs font-bold text-amber-dark">
                        {code}
                      </span>
                      <Icon className="h-4 w-4 shrink-0 text-leaf" strokeWidth={1.75} />
                      <span className="text-[15px] text-ink">{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Suspense>
            <ProductsBrowser products={products} />
          </Suspense>
        </div>
      </section>
    </section>
  );
}
