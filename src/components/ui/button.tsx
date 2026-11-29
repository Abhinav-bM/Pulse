import { cva, type VariantProps } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  [
    // Layout & type
    "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap select-none",
    "rounded-sm font-medium",
    // Motion
    "transition-colors duration-150 ease-standard",
    // Icons inside the button
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    // Disabled (styled via data-disabled, see the component below)
    "disabled:cursor-not-allowed data-disabled:text-fg-disabled data-disabled:shadow-none",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-fg-inverse enabled:hover:bg-primary-hover enabled:active:bg-primary-active data-disabled:bg-disabled",
        secondary:
          "border border-border bg-surface text-fg shadow-xs enabled:hover:border-border-strong enabled:hover:bg-hover enabled:active:bg-subtle data-disabled:bg-disabled data-[state=open]:bg-subtle",
        outline:
          "border border-primary-border text-primary enabled:hover:bg-primary-subtle enabled:active:bg-primary-border/50 data-disabled:border-border data-disabled:bg-disabled",
        ghost:
          "text-fg-secondary enabled:hover:bg-hover enabled:hover:text-fg enabled:active:bg-subtle data-[state=open]:bg-subtle data-[state=open]:text-fg",
        destructive:
          "bg-danger text-fg-inverse enabled:hover:bg-danger-hover enabled:active:bg-danger-active data-disabled:bg-disabled",
        "destructive-ghost": "text-danger-text enabled:hover:bg-danger-bg",
      },
      size: {
        sm: "h-7 px-2.5 text-small [&_svg]:size-3.5 [&_svg]:stroke-2",
        md: "h-8 px-3 text-body [&_svg]:size-4",
        lg: "h-10 px-4 text-body [&_svg]:size-4",
        "icon-sm": "size-7 [&_svg]:size-3.5 [&_svg]:stroke-2",
        "icon-md": "size-8 [&_svg]:size-4",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "md",
    },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Shows a spinner, blocks clicks, but keeps the normal (non-disabled) look. */
    loading?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  loading = false,
  disabled = false,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      data-disabled={disabled ? "" : undefined}
      aria-busy={loading || undefined}
      className={cn(
        buttonVariants({ variant, size }),
        // While loading: hide other icons so the spinner replaces them
        loading && "disabled:cursor-progress [&>svg:not(.animate-spin)]:hidden",
        className,
      )}
      {...props}
    >
      {loading && <LoaderCircle className="animate-spin" aria-hidden />}
      {children}
    </button>
  );
}
