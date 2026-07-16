import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
  {
    variants: {
      variant: {
        default:
          "bg-brand text-canvas shadow-sm hover:bg-brand-hover active:bg-brand-press rounded-capsule",
        accent:
          "bg-brand-yellow text-ink shadow-sm hover:bg-brand-yellow/90 rounded-capsule",
        destructive:
          "bg-danger text-canvas shadow-sm hover:bg-danger-deep rounded-capsule",
        outline:
          "border border-brand bg-canvas text-brand shadow-sm hover:bg-brand-warm rounded-capsule",
        secondary:
          "bg-brand-warm text-body shadow-sm hover:bg-hairline-soft rounded-capsule",
        ghost:
          "text-body hover:bg-brand-warm hover:text-body rounded-md",
        link: "text-brand underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2 has-[>svg]:px-4",
        sm: "h-9 rounded-capsule px-4 has-[>svg]:px-3",
        lg: "h-14 rounded-capsule px-6 has-[>svg]:px-5 text-base",
        icon: "size-11 rounded-capsule",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
