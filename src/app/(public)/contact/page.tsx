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
        <section className="bg-brand-deep py-16 text-white">
          <div className="mx-auto max-w-3xl px-4 py-8 text-center md:px-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-white/70">
              Contact Us
            </span>

            <h1 className="mt-5 font-display text-4xl font-semibold">
              Get In Touch
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-white/70">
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
            <Card>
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
                    <Card className="group transition-all hover:shadow-sm">
                      <CardContent className="flex items-center gap-4 p-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </div>

                        <div>
                          <p className="text-sm text-body-muted">{item.title}</p>
                          <p className="font-semibold text-body">{item.value}</p>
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
                className="flex items-center justify-center gap-3 rounded-capsule bg-[#25D366] px-5 py-4 font-medium text-white shadow-sm transition-all hover:opacity-90"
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
