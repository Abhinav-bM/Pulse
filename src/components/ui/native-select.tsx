import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { controlBase } from "./input";

type NativeSelectProps = Omit<ComponentProps<"select">, "size"> & {
  size?: "sm" | "md";
};

/** Styled browser <select>. Best for forms: accessible and mobile-friendly for free. */
export function NativeSelect({
  className,
  size = "md",
  children,
  ...props
}: NativeSelectProps) {
  return (
    <div className={cn("relative", className)}>
      <select
        className={cn(
          controlBase,
          "appearance-none pr-9 pl-3",
          size === "sm" ? "h-7" : "h-8",
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-fg-muted"
        aria-hidden
      />
    </div>
  );
}
