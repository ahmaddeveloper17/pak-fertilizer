import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/site/contact-form";

export default function ContactPage() {
  const contactInfo = [
    {
      title: "Visit Us",
      value: "Multan, Punjab, Pakistan",
      icon: MapPin,
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      title: "Call Us",
      value: "+92 300 0000000",
      icon: Phone,
      color: "text-blue-600 bg-blue-50",
    },
    {
      title: "Email",
      value: "info@zamoraag.com",
      icon: Mail,
      color: "text-amber-600 bg-amber-50",
    },
  ];

  return (
    <section className="bg-[#FAFAF8] py-16">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Contact Us
          </span>

          <h1 className="mt-5 font-display text-4xl font-semibold text-[#14140F]">
            Get In Touch
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[#6B6A63]">
            Questions about stock availability, pricing, or crop
            recommendations? Our team is here to help.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-5">
          {/* Form */}
          <Card className="rounded-3xl border border-[#14140F]/10 shadow-lg md:col-span-3">
            <CardContent className="p-8">
              <ContactForm />
            </CardContent>
          </Card>

          {/* Contact Details */}
          <div className="space-y-5 md:col-span-2">
            {[
              {
                icon: MapPin,
                title: "Address",
                value: "Multan, Punjab, Pakistan",
              },
              {
                icon: Phone,
                title: "Phone",
                value: "+92 300 0000000",
              },
              {
                icon: Mail,
                title: "Email",
                value: "info@pakfer.com",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <Card
                  key={item.title}
                  className="group rounded-2xl border border-[#14140F]/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="flex items-center gap-4 p-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-transform group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-sm text-[#6B6A63]">{item.title}</p>
                      <p className="font-semibold text-[#14140F]">
                        {item.value}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            <Link
              href="https://wa.me/923000000000"
              target="_blank"
              className="flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-5 py-4 font-medium text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
