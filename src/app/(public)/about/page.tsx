import { ShieldCheck, Users, Truck, Sprout } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: Sprout,
    title: "Field-tested formulations",
    body: "Every product we stock is chosen for real performance in local soil and climate conditions, not just lab results.",
  },
  {
    icon: Truck,
    title: "Reliable local supply",
    body: "We keep stock moving across districts so growers get what they need when the season demands it.",
  },
  {
    icon: Users,
    title: "Grower-first advice",
    body: "Our team helps you match the right input to the right crop, not just sell whatever is in stock.",
  },
  {
    icon: ShieldCheck,
    title: "Consistent quality",
    body: "We work with dependable sources so composition and quality don't vary from batch to batch.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-forest py-16 text-wheat">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <h1 className="font-display text-4xl font-semibold">
            About Pak Fertilizer
          </h1>
          <p className="mt-4 text-wheat/80">
            Pak Fertilizer Pvt Ltd supplies fertilizers, insecticides,
            fungicides, herbicides and granules to growers across Pakistan, with
            a focus on quality, availability, and straightforward service — from
            Multan to every district we reach.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold">Our mission</h2>
            <p className="mt-3 leading-relaxed text-foreground/80">
              We started Pak Fertilizer to close the gap between what growers
              need in the field and what&apos;s easy to find nearby. That means
              keeping a wide, well-organized range of fertilizers and crop
              protection products in stock, backed by people who actually
              understand what each product is for.
            </p>
            <p className="mt-3 leading-relaxed text-foreground/80">
              As the business has grown, our focus hasn&apos;t changed:
              dependable supply, fair pricing, and advice you can trust when
              you&apos;re deciding what to put down on your land this season.
            </p>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-xl bg-wheat-dim md:aspect-square">
            <div className="flex h-full items-center justify-center">
              <Sprout className="size-20 text-leaf/50" strokeWidth={1} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-wheat-dim/50 py-14">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <h2 className="text-center font-display text-2xl font-semibold">
            Why growers choose us
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {values.map((v) => (
              <Card key={v.title}>
                <CardContent className="flex gap-4 pt-5 pb-5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-leaf/10 text-leaf">
                    <v.icon className="size-5" />
                  </div>
                  <div>
                    <p className="font-display font-semibold">{v.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {v.body}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
