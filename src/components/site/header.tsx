"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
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
    <header className="relative sticky top-0 z-50 bg-forest text-wheat shadow-sm">
      {/* Soil accent line */}
      <div className="h-0.5 bg-gradient-to-r from-soil/40 via-amber to-soil/40" />
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-2xl shadow-lg">
            <Image src="/logo.jpeg" alt="Pak Fertilizer" fill className="object-cover" />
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
          <motion.div
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.div>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute left-0 right-0 top-full overflow-hidden border-t border-white/10 bg-forest/95 backdrop-blur-xl md:hidden"
          >
            <nav className="space-y-2 px-4 py-4">
              {navItems.map((item, i) => {
                const active = pathname === item.href;

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                  >
                    <Link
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
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24, duration: 0.3 }}
                className="pt-2"
              >
                <Button
                  asChild
                  className="w-full rounded-xl bg-amber text-ink hover:bg-amber/90"
                >
                  <Link href="/contact" onClick={() => setOpen(false)}>
                    Get In Touch
                  </Link>
                </Button>
              </motion.div>

              <motion.a
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                href="tel:+923000000000"
                className="flex items-center justify-center gap-2 pt-4 text-sm text-wheat/70"
              >
                <Phone className="h-4 w-4" />
                +92 300 0000000
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
