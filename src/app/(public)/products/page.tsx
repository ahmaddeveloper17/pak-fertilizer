import { connectDB } from "@/lib/mongodb";
import ProductModel from "@/models/Product";
import type { PublicProduct } from "@/components/site/product-card";
import { ProductsHeroSection } from "@/components/site/sections/products-hero-section";
import { ProductsContentSection } from "@/components/site/sections/products-content-section";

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

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <section>
      <ProductsHeroSection />
      <ProductsContentSection products={products} />
    </section>
  );
}
