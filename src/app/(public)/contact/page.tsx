import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/site/contact-form";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";

export default function ContactPage() {
  return (
    <section>
      {/* Hero */}
      <Reveal>
        <section className="bg-forest py-16 text-wheat">
          <div className="mx-auto max-w-3xl px-4 py-8 text-center md:px-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-wheat/20 bg-wheat/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-wheat">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              Contact Us
            </span>

            <h1 className="mt-5 font-display text-4xl font-semibold">
              Get In Touch
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-wheat/80">
              Questions about stock availability, pricing, or crop
              recommendations? Our team is here to help.
            </p>
          </div>
        </section>
      </Reveal>

      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="grid gap-8 md:grid-cols-5">
          {/* Form */}
          <Reveal className="md:col-span-3" delay={0.1}>
            <Card className="rounded-2xl border border-ink/10 shadow-lg">
              <CardContent className="p-6">
                <ContactForm />
              </CardContent>
            </Card>
          </Reveal>

          {/* Contact Details */}
          <div className="space-y-5 md:col-span-2">
            <StaggerContainer>
              {[
                { icon: MapPin, title: "Address", value: "Multan, Punjab, Pakistan" },
                { icon: Phone, title: "Phone", value: "+92 300 0000000" },
                { icon: Mail, title: "Email", value: "info@pakfer.com" },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <StaggerItem key={item.title}>
                    <Card className="group rounded-xl border border-ink/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                      <CardContent className="flex items-center gap-4 p-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-leaf/10 text-leaf transition-transform group-hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </div>

                        <div>
                          <p className="text-sm text-muted-foreground">{item.title}</p>
                          <p className="font-semibold text-ink">{item.value}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            <Reveal delay={0.3}>
              <Link
                href="https://wa.me/923000000000"
                target="_blank"
                className="flex items-center justify-center gap-3 rounded-xl bg-[#25D366] px-5 py-4 font-medium text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
