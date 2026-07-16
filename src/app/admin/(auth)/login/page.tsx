"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { signIn } from "next-auth/react";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { toast } from "sonner";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setLoading(false);

    if (res?.error) {
      toast.error("Invalid email or password");
      return;
    }
    router.push("/admin/dashboard");
    router.refresh();
  }

  return (
    <div className="relative flex min-h-svh w-full items-center justify-center overflow-hidden px-4">
      {/* Background image */}
      <Image
        src="/hero-img.jpg"
        alt=""
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-ink/70" />

      {/* Furrow texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0px, transparent 28px, rgba(255,255,255,0.03) 28px, rgba(255,255,255,0.03) 29px)",
        }}
      />

      {/* Soil accent line */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-soil/40 via-amber to-soil/40" />

      <Card className="relative w-full max-w-sm border-wheat/10 bg-forest/80 p-2 py-3 shadow-2xl backdrop-blur-xl">
        <CardHeader className="items-center text-center">
          <div className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-amber shadow-lg">
            <Lock className="size-6 text-ink" />
          </div>
          <CardTitle className="text-2xl text-wheat">Admin Login</CardTitle>
          <CardDescription className="text-wheat/60">
            Sign in to manage products
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="email" className="text-wheat/80">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="@pakfer.com"
                className="border-wheat/15 bg-wheat/5 text-wheat placeholder:text-wheat/40 focus:border-amber"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="password" className="text-wheat/80">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="border-wheat/15 bg-wheat/5 text-wheat placeholder:text-wheat/40 focus:border-amber"
              />
            </div>
            <Button
              type="submit"
              className="mt-2 w-full bg-amber text-ink hover:bg-amber/90"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
