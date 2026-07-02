"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf, Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-forest/995 text-wheat shadow-sm backdrop-blur-xl supports-[backdrop-filter]:bg-forest/70">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber text-ink shadow-lg">
            <Leaf className="h-5 w-5" />
          </div>

          <div>
            <p className="font-display text-lg font-semibold leading-none">
              Pak Fertilizer
            </p>
            <p className="mt-1 text-xs tracking-[0.2em] text-wheat/60 uppercase">
              Agriculture Solutions
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                  active
                    ? "bg-amber text-ink shadow"
                    : "text-wheat/75 hover:bg-white/10 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href="tel:+923000000000"
            className="flex items-center gap-2 text-sm text-wheat/75 transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4" />
            +92 300 0000000
          </a>

          <Button
            asChild
            className="rounded-xl bg-amber text-ink hover:bg-amber/90"
          >
            <Link href="/contact">Get In Touch</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="rounded-xl border border-white/10 bg-white/5 p-2 transition-colors hover:bg-white/10 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "overflow-hidden border-t border-white/10 bg-forest/90 backdrop-blur-xl transition-all duration-300 md:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="space-y-2 px-4 py-4">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-xl px-4 py-3 text-sm font-medium transition-all",
                  active
                    ? "bg-amber text-ink"
                    : "text-wheat/80 hover:bg-white/10 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="pt-2">
            <Button
              asChild
              className="w-full rounded-xl bg-amber text-ink hover:bg-amber/90"
            >
              <Link href="/contact" onClick={() => setOpen(false)}>
                Get In Touch
              </Link>
            </Button>
          </div>

          <a
            href="tel:+923000000000"
            className="flex items-center justify-center gap-2 pt-4 text-sm text-wheat/70"
          >
            <Phone className="h-4 w-4" />
            +92 300 0000000
          </a>
        </nav>
      </div>
    </header>
  );
}
