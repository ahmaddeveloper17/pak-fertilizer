import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger";
import { TiltCard } from "@/components/animations/tilt-card";
import { LeafPattern } from "@/components/site/svg/bg-pattern";
import { cropIconMap } from "@/components/site/svg/crop-icons";
import { HeadingUnderline } from "@/components/site/svg/heading-underline";

interface CropItem {
  crop: keyof typeof cropIconMap;
  desc: string;
  areas: string;
}

const crops: CropItem[] = [
  {
    crop: "Wheat",
    desc: "High-yield NPK blends for Rabi wheat cycles across south Punjab.",
    areas: "Multan, Bahawalpur, Sahiwal",
  },
  {
    crop: "Cotton",
    desc: "Specialized insecticide and fertilizer packs for Kharif cotton.",
    areas: "Rahim Yar Khan, Vehari, Lodhran",
  },
  {
    crop: "Sugarcane",
    desc: "Custom soil nutrition programs for sugarcane belt districts.",
    areas: "Jhang, Sargodha, Layyah",
  },
  {
    crop: "Rice",
    desc: "Basmati and IRRI-focused formulas for rice-growing zones.",
    areas: "Hafizabad, Gujranwala, Sheikhupura",
  },
  {
    crop: "Mango",
    desc: "Fruiting-stage nutrition and pest control for mango orchards.",
    areas: "Multan, Khanewal, Muzaffargarh",
  },
  {
    crop: "Vegetables",
    desc: "Balanced micronutrient mixes for tomato, chili, and potato.",
    areas: "All districts",
  },
];

const cropImages = [
  "/growth.jpg",
  "/spraying.jpg",
  "/fungiside.jpg",
  "/happy-farmer.jpg",
  "/bg-2.jpg",
  "/npk.webp",
];

export function BestUsesSection() {
  return (
    <section className="relative border-t border-hairline-soft bg-brand-warm/30">
      <LeafPattern className="text-brand" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-6">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Best Uses
          </span>
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink md:text-3xl">
            Our Products are Best for
          </h2>
          <HeadingUnderline className="text-brand" />
          <p className="mt-2 text-sm text-body-muted">
            Formulated for the crops and conditions that matter most to
            Punjab&apos;s growers.
          </p>
        </Reveal>

        {/* Desktop overlapping cards */}
        <StaggerContainer className="mt-10 hidden cursor-pointer flex-row justify-center md:flex">
          {crops.map((item, i) => {
            const Icon = cropIconMap[item.crop];
            return (
              <StaggerItem key={item.crop}>
                <TiltCard>
                  <div
                    className={`group relative w-56 shrink-0 overflow-hidden rounded-md border border-hairline-soft bg-canvas shadow-sm transition-all duration-300 hover:z-10 hover:scale-110 hover:shadow-xl ${
                      i !== 0 ? "-ml-20" : ""
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-brand-warm">
                      <Image
                        src={cropImages[i]}
                        alt={item.crop}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-white/80 backdrop-blur shadow-sm">
                        <Icon className="size-4 text-brand" />
                      </div>
                    </div>
                    <div className="p-4 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2">
                      <h3 className="text-sm font-semibold text-ink-soft">
                        {item.crop}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-body-muted">
                        {item.desc}
                      </p>
                      <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.1em] text-brand">
                        {item.areas}
                      </p>
                    </div>
                    <div className="absolute bottom-3 left-3 transition-opacity duration-300 group-hover:opacity-0">
                      <span className="rounded-sm bg-brand/80 px-2 py-0.5 text-[10px] font-semibold text-white">
                        {item.crop}
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Mobile grid fallback */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:hidden">
          {crops.map((item, i) => {
            const Icon = cropIconMap[item.crop];
            return (
              <div key={item.crop}>
                <div className="overflow-hidden rounded-md border border-hairline-soft bg-canvas">
                  <div className="relative aspect-[4/3] overflow-hidden bg-brand-warm">
                    <Image
                      src={cropImages[i]}
                      alt={item.crop}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-white/80 backdrop-blur shadow-sm">
                      <Icon className="size-4 text-brand" />
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-ink-soft">
                      {item.crop}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-body-muted">
                      {item.desc}
                    </p>
                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-brand">
                      {item.areas}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
