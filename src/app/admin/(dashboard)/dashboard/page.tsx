import { connectDB } from "@/lib/mongodb";
import Product, { PRODUCT_CATEGORIES } from "@/models/Product";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Sprout, Star, PackageX, TrendingUp, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";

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

  const inStock = total - outOfStock;
  const stockPercentage = total > 0 ? Math.round((inStock / total) * 100) : 0;

  return (
    <div className="grid gap-6">
      {/* Header */}
      <Reveal>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-semibold text-ink">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Overview of your product catalog</p>
          </div>
          <Button asChild className="bg-amber text-ink hover:bg-amber/90">
            <Link href="/admin/products/new">Add product</Link>
          </Button>
        </div>
      </Reveal>

      {/* Stat cards */}
      <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StaggerItem>
          <Card className="border-l-4 border-l-leaf shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardDescription className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Total products
              </CardDescription>
              <div className="flex size-8 items-center justify-center rounded-lg bg-leaf/10">
                <Sprout className="size-4 text-leaf" />
              </div>
            </CardHeader>
            <CardContent className="pb-5">
              <CardTitle className="text-3xl font-bold text-ink">{total}</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">All catalog items</p>
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem>
          <Card className="border-l-4 border-l-amber shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardDescription className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                In stock
              </CardDescription>
              <div className="flex size-8 items-center justify-center rounded-lg bg-amber/10">
                <TrendingUp className="size-4 text-amber" />
              </div>
            </CardHeader>
            <CardContent className="pb-5">
              <CardTitle className="text-3xl font-bold text-ink">{inStock}</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">{stockPercentage}% of catalog</p>
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem>
          <Card className="border-l-4 border-l-amber-dark shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardDescription className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Featured
              </CardDescription>
              <div className="flex size-8 items-center justify-center rounded-lg bg-amber/10">
                <Star className="size-4 text-amber-dark" />
              </div>
            </CardHeader>
            <CardContent className="pb-5">
              <CardTitle className="text-3xl font-bold text-ink">{featured}</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">Promoted items</p>
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem>
          <Card className="border-l-4 border-l-destructive shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardDescription className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Out of stock
              </CardDescription>
              <div className="flex size-8 items-center justify-center rounded-lg bg-destructive/10">
                <PackageX className="size-4 text-destructive" />
              </div>
            </CardHeader>
            <CardContent className="pb-5">
              <CardTitle className="text-3xl font-bold text-destructive">{outOfStock}</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">Needs restock</p>
            </CardContent>
          </Card>
        </StaggerItem>
      </StaggerContainer>

      {/* Category breakdown */}
      <Reveal>
        <Card className="shadow-sm">
          <CardHeader className="border-b border-ink/10 bg-forest/5 px-5 py-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base text-forest">By category</CardTitle>
                <CardDescription className="text-xs">Product distribution across categories</CardDescription>
              </div>
              <div className="flex size-8 items-center justify-center rounded-lg bg-forest/10">
                <Sprout className="size-4 text-forest" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-5">
            <div className="grid gap-4 sm:grid-cols-5">
              {byCategory.map(({ category, count }, i) => {
                const colors = [
                  "border-leaf bg-leaf/5",
                  "border-amber bg-amber/5",
                  "border-soil bg-soil/5",
                  "border-forest bg-forest/5",
                  "border-amber-dark bg-amber-dark/5",
                ];
                const barColors = [
                  "bg-leaf",
                  "bg-amber",
                  "bg-soil",
                  "bg-forest",
                  "bg-amber-dark",
                ];
                const idx = i % colors.length;
                const maxCount = Math.max(...byCategory.map((c) => c.count), 1);
                const barWidth = Math.max((count / maxCount) * 100, 5);

                return (
                  <div
                    key={category}
                    className={`rounded-xl border-l-4 p-4 ${colors[idx]} shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md`}
                  >
                    <p className="text-2xl font-bold text-ink">{count}</p>
                    <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {category}
                    </p>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full transition-all ${barColors[idx]}`}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </Reveal>

      {/* Quick alert */}
      {outOfStock > 0 && (
        <Reveal>
          <div className="flex items-center gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
            <AlertTriangle className="size-5 shrink-0" />
            <p>
              <strong>{outOfStock}</strong> product{outOfStock > 1 ? "s are" : " is"} out of stock.
              <Link href="/admin/products" className="ml-1 underline underline-offset-2 hover:no-underline">
                View products
              </Link>
            </p>
          </div>
        </Reveal>
      )}
    </div>
  );
}
