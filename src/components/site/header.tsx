"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { MapPin, Phone, Mail, Menu, X } from "lucide-react";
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
    <header className="sticky top-0 z-50 bg-canvas">
      {/* Top bar */}
      <div className="hidden border-b border-hairline-soft bg-brand-deep md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-5 text-xs text-white/70">
            <span className="flex items-center gap-1.5">
              <Phone className="size-3" />
              +92 300 0000000
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3" />
              Multan, Punjab, Pakistan
            </span>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-white/70">
            <Mail className="size-3" />
            info@pakfertilizer.com
          </span>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-hairline-soft bg-canvas">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 transition-opacity hover:opacity-90"
          >
            <div className="relative h-10 w-10 overflow-hidden rounded-md">
              <Image src="/logo.jpeg" alt="Pak Fertilizer" fill className="object-cover" />
            </div>
            <div>
              <p className="text-sm font-semibold leading-none text-ink-soft">
                Pak Fertilizer
              </p>
              <p className="mt-0.5 text-xs text-body-muted">
                Agriculture Solutions
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-md px-4 py-2 text-sm font-semibold transition-colors",
                    active
                      ? "bg-brand-warm text-body"
                      : "text-body-muted hover:bg-brand-warm hover:text-body",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-4 md:flex">
            <Button asChild>
              <Link href="/contact">Get In Touch</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="rounded-md border border-hairline-soft p-2 transition-colors hover:bg-brand-warm md:hidden"
          >
            <motion.div
              animate={{ rotate: open ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              {open ? <X className="h-5 w-5 text-body" /> : <Menu className="h-5 w-5 text-body" />}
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
              className="border-t border-hairline-soft bg-canvas shadow-sm md:hidden"
            >
              <nav className="space-y-1 px-4 py-4">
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
                          "block rounded-md px-4 py-3 text-sm font-semibold transition-colors",
                          active
                            ? "bg-brand-warm text-body"
                            : "text-body-muted hover:bg-brand-warm hover:text-body",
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
                  className="pt-3"
                >
                  <Button
                    asChild
                    className="w-full"
                    onClick={() => setOpen(false)}
                  >
                    <Link href="/contact">Get In Touch</Link>
                  </Button>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
