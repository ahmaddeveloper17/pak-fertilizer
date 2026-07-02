import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import { ProductForm, type ProductFormInitialValues } from "@/components/admin/product-form";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const product = await Product.findById(id).lean();
  if (!product) notFound();

  const initial: ProductFormInitialValues = {
    _id: product._id.toString(),
    name: product.name,
    slug: product.slug,
    category: product.category as ProductFormInitialValues["category"],
    composition: product.composition ?? "",
    npkN: product.npk?.n?.toString() ?? "",
    npkP: product.npk?.p?.toString() ?? "",
    npkK: product.npk?.k?.toString() ?? "",
    description: product.description ?? "",
    price: product.price?.toString() ?? "",
    inStock: product.inStock,
    featured: product.featured,
    images: product.images ?? [],
    cropSuitability: product.cropSuitability ?? [],
    packagingSizes: product.packagingSizes ?? [],
  };

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-display font-semibold">Edit product</h1>
        <p className="text-sm text-muted-foreground">{product.name}</p>
      </div>
      <ProductForm initial={initial} />
    </div>
  );
}
