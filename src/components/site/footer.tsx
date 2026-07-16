import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { Reveal } from "@/components/animations/reveal";

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z" />
    </svg>
  );
}
function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-forest text-wheat">
      {/* Top Accent */}
      <div className="h-1 bg-gradient-to-r from-amber via-emerald-500 to-amber" />

      {/* Background Glow */}
      <div className="absolute -top-32 left-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-amber/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-6 md:py-10 md:px-6">
        <Reveal>
          <div className="grid gap-8 md:gap-12 md:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
            {/* Brand */}
            <div>
              <Link href="/" className="flex items-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded-2xl shadow-lg">
                  <Image
                    src="/logo.jpeg"
                    alt="Pak Fertilizer"
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Pak Fertilizer
                  </h3>
                  <p className="text-xs uppercase tracking-[0.25em] text-wheat/50">
                    Agriculture Solutions
                  </p>
                </div>
              </Link>

              <p className="mt-5 max-w-sm text-sm leading-7 text-wheat/65">
                Supplying premium fertilizers and crop protection solutions
                across Pakistan with trusted quality, expert guidance, and
                reliable service.
              </p>

              <div className="mt-6 flex gap-3">
                {[FacebookIcon, InstagramIcon].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-amber hover:bg-amber hover:text-ink"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
                Quick Links
              </h4>

              <ul className="space-y-3 text-sm">
                {[
                  ["Home", "/"],
                  ["About", "/about"],
                  ["Products", "/products"],
                  ["Contact", "/contact"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-wheat/65 transition-colors hover:text-amber"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
                Categories
              </h4>

              <ul className="space-y-3 text-sm">
                {PRODUCT_CATEGORIES.map((category) => (
                  <li key={category}>
                    <Link
                      href={`/products?category=${category}`}
                      className="text-wheat/65 transition-colors hover:text-amber"
                    >
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
                Contact
              </h4>

              <ul className="space-y-4 text-sm text-wheat/65">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 text-amber" />
                  <span>Multan, Punjab, Pakistan</span>
                </li>

                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-amber" />
                  <a href="tel:+923000000000" className="hover:text-amber">
                    +92 300 0000000
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-amber" />
                  <a href="mailto:info@pakfer.com" className="hover:text-amber">
                    info@pakfertilizer.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 pb-2 text-sm text-wheat/50 md:flex-row">
          <p>
            © {new Date().getFullYear()} Pak Fertilizer Pvt. Ltd. All rights
            reserved.
          </p>

          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-amber">
              Privacy Policy
            </Link>

            <Link href="/terms" className="hover:text-amber">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
