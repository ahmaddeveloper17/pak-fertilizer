import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-12 w-full min-w-0 rounded-md border border-hairline bg-canvas px-4 py-3 text-sm shadow-sm transition-colors outline-none placeholder:text-mute-soft disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/30",
        className
      )}
      {...props}
    />
  );
}

export { Input };
