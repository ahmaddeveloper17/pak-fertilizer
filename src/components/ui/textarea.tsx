import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-20 w-full rounded-md border border-hairline bg-canvas px-4 py-3 text-sm shadow-sm transition-colors outline-none placeholder:text-mute-soft disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/30",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
