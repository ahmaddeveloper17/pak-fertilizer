import { connectDB } from "@/lib/mongodb";

export const dynamic = "force-dynamic";
import Product, { PRODUCT_CATEGORIES } from "@/models/Product";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Sprout, Star, PackageX } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function DashboardPage() {
  await connectDB();
  const [total, featured, outOfStock, byCategory] = await Promise.all([
    Product.countDocuments(),
    Product.countDocuments({ featured: true }),
    Product.countDocuments({ inStock: false }),
    Promise.all(
      PRODUCT_CATEGORIES.map(async (category) => ({
        category,
        count: await Product.countDocuments({ category }),
      }))
    ),
  ]);

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-semibold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Overview of your product catalog</p>
        </div>
        <Button asChild variant="accent">
          <Link href="/admin/products/new">Add product</Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription>Total products</CardDescription>
            <Sprout className="size-4 text-leaf" />
          </CardHeader>
          <CardContent>
            <CardTitle className="text-3xl">{total}</CardTitle>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription>Featured</CardDescription>
            <Star className="size-4 text-amber" />
          </CardHeader>
          <CardContent>
            <CardTitle className="text-3xl">{featured}</CardTitle>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription>Out of stock</CardDescription>
            <PackageX className="size-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <CardTitle className="text-3xl">{outOfStock}</CardTitle>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">By category</CardTitle>
        </CardHeader>
        <CardContent className="pb-5">
          <div className="grid gap-3 sm:grid-cols-5">
            {byCategory.map(({ category, count }) => (
              <div key={category} className="rounded-lg border bg-secondary/50 p-3 text-center">
                <p className="text-2xl font-display font-semibold">{count}</p>
                <p className="text-xs text-muted-foreground">{category}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
