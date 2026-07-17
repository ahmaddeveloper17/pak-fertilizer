import { connectDB } from "@/lib/mongodb";
import ProductModel from "@/models/Product";
import type { PublicProduct } from "@/components/site/product-card";
import { HeroSection } from "@/components/site/sections/hero-section";
import { StatsSection } from "@/components/site/sections/stats-section";
import { CategorySection } from "@/components/site/sections/category-section";
import { CropSelectorSection } from "@/components/site/sections/crop-selector-section";
import { BestUsesSection } from "@/components/site/sections/best-uses-section";
import { BeforeAfterSection } from "@/components/site/sections/before-after-section";
import { ProductComparisonSection } from "@/components/site/sections/product-comparison-section";
import { FeaturedSection } from "@/components/site/sections/featured-section";
import { CTASection } from "@/components/site/sections/cta-section";
import { SectionDivider, SectionDividerFlip } from "@/components/site/svg/section-divider";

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

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <>
      <HeroSection />
      <StatsSection />
      <CategorySection />
      <SectionDivider className="text-brand-warm/30" />
      <CropSelectorSection />
      <SectionDividerFlip className="text-brand-warm/30" />
      <BestUsesSection />
      <BeforeAfterSection />
      <ProductComparisonSection />
      <FeaturedSection products={featured} />
      <CTASection />
    </>
  );
}
