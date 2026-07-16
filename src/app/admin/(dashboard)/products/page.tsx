import Link from "next/link";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import { Button } from "@/components/ui/button";
import { ProductsTable, type AdminProductRow } from "@/components/admin/products-table";
import { Plus } from "lucide-react";



export default async function AdminProductsPage() {
  await connectDB();
  const products = await Product.find().sort({ createdAt: -1 }).lean();

  const rows: AdminProductRow[] = products.map((p) => ({
    _id: p._id.toString(),
    name: p.name,
    slug: p.slug,
    category: p.category,
    images: p.images ?? [],
    inStock: p.inStock,
    featured: p.featured,
    price: p.price ?? null,
  }));

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-semibold text-ink">Products</h1>
          <p className="text-sm text-muted-foreground">{rows.length} total</p>
        </div>
        <Button asChild className="bg-amber text-ink hover:bg-amber/90">
          <Link href="/admin/products/new">
            <Plus className="size-4" /> Add product
          </Link>
        </Button>
      </div>
      <ProductsTable initialProducts={rows} />
    </div>
  );
}
