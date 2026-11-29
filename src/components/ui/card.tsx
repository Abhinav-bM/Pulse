import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = ComponentProps<"div"> & {
  /** Edge-to-edge body for lists and tables. Header gets a divider instead of padding. */
  flush?: boolean;
};

export function Card({ flush = false, className, ...props }: CardProps) {
  return (
    <div
      data-flush={flush ? "" : undefined}
      className={cn(
        "group/card flex flex-col rounded-md border bg-surface",
        flush ? "overflow-hidden" : "gap-4 p-5",
        className,
      )}
      {...props}
    />
  );
}

type CardHeaderProps = Omit<ComponentProps<"div">, "title"> & {
  title: ReactNode;
  description?: ReactNode;
  /** Buttons or a link shown on the right (ghost sm buttons, "View all"). */
  action?: ReactNode;
  /** Heading level. Pick what fits the page outline. */
  as?: "h2" | "h3" | "h4";
};

export function CardHeader({
  title,
  description,
  action,
  as: Heading = "h3",
  className,
  ...props
}: CardHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-3",
        // In a flush card the header carries its own padding + divider
        "group-data-flush/card:border-b group-data-flush/card:border-divider group-data-flush/card:px-5 group-data-flush/card:py-4",
        className,
      )}
      {...props}
    >
      <div className="min-w-0">
        <Heading className="text-body font-semibold text-fg">{title}</Heading>
        {description && (
          <p className="mt-0.5 text-small text-fg-muted">{description}</p>
        )}
      </div>
      {action && (
        <div className="flex shrink-0 items-center gap-1">{action}</div>
      )}
    </div>
  );
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("min-w-0", className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 border-t border-divider px-5 py-3 text-small",
        // Default card: pull the footer out to the card edges
        "-mx-5 -mb-5 group-data-flush/card:m-0",
        className,
      )}
      {...props}
    />
  );
}
