import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  [
    "inline-flex h-5 shrink-0 items-center gap-1 whitespace-nowrap rounded-xs border px-2 text-caption",
    // With an icon: tighter left padding, 12px icon with 2px stroke
    "has-[>svg]:px-1.5 [&>svg]:size-3 [&>svg]:shrink-0 [&>svg]:stroke-2",
  ],
  {
    variants: {
      tone: {
        neutral: "border-border bg-subtle text-fg-secondary",
        outline: "border-status-pending-border bg-surface text-fg-secondary",
        primary: "border-primary-border bg-primary-subtle text-primary-text",
        success: "border-success-border bg-success-bg text-success-text",
        warning: "border-warning-border bg-warning-bg text-warning-text",
        danger: "border-danger-border bg-danger-bg text-danger-text",
        info: "border-info-border bg-info-bg text-info-text",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ tone, className, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
