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
    <footer className="border-t border-hairline-soft bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-8 md:py-10 md:px-6">
        <Reveal>
          <div className="grid gap-8 md:gap-12 md:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
            {/* Brand */}
            <div>
              <Link href="/" className="flex items-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded-md">
                  <Image
                    src="/logo.jpeg"
                    alt="Pak Fertilizer"
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-ink-soft">
                    Pak Fertilizer
                  </h3>
                  <p className="text-xs text-body-muted">
                    Agriculture Solutions
                  </p>
                </div>
              </Link>

              <p className="mt-5 max-w-sm text-sm leading-7 text-body-muted">
                Supplying premium fertilizers and crop protection solutions
                across Pakistan with trusted quality, expert guidance, and
                reliable service.
              </p>

              <div className="mt-6 flex gap-3">
                {[FacebookIcon, InstagramIcon].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-hairline-soft transition-colors hover:bg-brand-warm hover:text-body"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="mb-5 text-sm font-semibold text-ink-soft">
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
                      className="text-body-muted transition-colors hover:text-brand"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="mb-5 text-sm font-semibold text-ink-soft">
                Categories
              </h4>

              <ul className="space-y-3 text-sm">
                {PRODUCT_CATEGORIES.map((category) => (
                  <li key={category}>
                    <Link
                      href={`/products?category=${category}`}
                      className="text-body-muted transition-colors hover:text-brand"
                    >
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-5 text-sm font-semibold text-ink-soft">
                Contact
              </h4>

              <ul className="space-y-4 text-sm text-body-muted">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <span>Multan, Punjab, Pakistan</span>
                </li>

                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-brand" />
                  <a href="tel:+923000000000" className="hover:text-brand">
                    +92 300 0000000
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-brand" />
                  <a href="mailto:info@pakfer.com" className="hover:text-brand">
                    info@pakfertilizer.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-hairline-soft pt-6 text-xs text-body-muted md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Pak Fertilizer Pvt. Ltd. All rights
            reserved.
          </p>

          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-brand">
              Privacy Policy
            </Link>

            <Link href="/terms" className="hover:text-brand">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
