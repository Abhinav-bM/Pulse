import { Search } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Shared look for every text-like control (input, textarea, select). */
export const controlBase = cn(
  "w-full rounded-sm border border-input bg-surface text-body text-fg",
  "transition-[border-color,box-shadow] duration-150 ease-standard",
  "hover:border-input-hover",
  // Focus: blue border carries the contrast, soft 3px halo is decoration
  "focus-visible:border-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/15",
  "disabled:cursor-not-allowed disabled:border-border disabled:bg-disabled disabled:text-fg-disabled",
  // Error: red border always, red halo when focused
  "aria-invalid:border-danger aria-invalid:ring-danger/15",
);

const heights = { sm: "h-7", md: "h-8" } as const;
type ControlSize = keyof typeof heights;

// Native <input> already has a numeric `size` attribute, so we replace it with ours
type InputProps = Omit<ComponentProps<"input">, "size"> & {
  size?: ControlSize;
};

export function Input({
  className,
  size = "md",
  type = "text",
  ...props
}: InputProps) {
  return (
    <input
      type={type}
      className={cn(
        controlBase,
        heights[size],
        "px-3 read-only:border-border read-only:bg-app",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        controlBase,
        "min-h-20 resize-y px-3 py-2 leading-normal read-only:border-border read-only:bg-app",
        className,
      )}
      {...props}
    />
  );
}

/** Input with a leading search icon. `className` sizes the wrapper (e.g. "w-70"). */
export function SearchInput({
  className,
  size = "md",
  ...props
}: Omit<InputProps, "type">) {
  return (
    <div className={cn("relative", className)}>
      <Search
        className={cn(
          "pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-fg-muted",
          size === "sm" ? "size-3.5" : "size-4",
        )}
        aria-hidden
      />
      <Input type="search" size={size} className="pl-9" {...props} />
    </div>
  );
}
