import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center border px-2.5 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 gap-1",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground rounded-full",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground rounded-full",
        accent:
          "border-transparent bg-accent text-accent-foreground rounded-full",
        outline:
          "border-brand text-brand bg-canvas rounded-full",
        destructive:
          "border-transparent bg-destructive text-white rounded-full",
        "in-stock":
          "border border-brand text-brand bg-canvas rounded-full",
        "delivery-eta":
          "bg-brand-warm text-body rounded-sm",
        category:
          "bg-hairline-soft text-body font-semibold rounded-full",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";
  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
