import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  type LucideIcon,
} from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tooltip } from "./tooltip";

type TablePagination = {
  className?: string;
  currentPage: number;
  hasNextPage: boolean;
  hasPrevious: boolean;
  onNext: () => void;
  onPrevious: () => void;
  pageSize: number;
  totalRecords: number;
};

/** Card container. Scrolls horizontally when columns don't fit (tablet). */
export function TableContainer({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative overflow-x-auto rounded-md border bg-surface",
        className,
      )}
      {...props}
    />
  );
}

export function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <table
      className={cn("w-full border-collapse text-left", className)}
      {...props}
    />
  );
}

export function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return <thead className={cn("border-b bg-subtle", className)} {...props} />;
}

export function TableBody(props: ComponentProps<"tbody">) {
  return <tbody {...props} />;
}

type TableRowProps = ComponentProps<"tr"> & {
  selected?: boolean;
  density?: "default" | "compact";
};

export function TableRow({
  selected,
  density = "default",
  className,
  ...props
}: TableRowProps) {
  return (
    <tr
      data-state={selected ? "selected" : undefined}
      className={cn(
        "group/row border-b border-divider last:border-b-0",
        "transition-colors duration-150 hover:bg-hover",
        "data-[state=selected]:bg-primary-subtle",
        density === "compact" ? "h-9" : "h-11",
        className,
      )}
      {...props}
    />
  );
}

/** Shared horizontal padding: 12px, and 16px on the outer edges of the row. */
const cellPadding = "px-3 first:pl-4 last:pr-4";

export function TableHead({ className, ...props }: ComponentProps<"th">) {
  return (
    <th
      scope="col"
      className={cn(
        "h-9 whitespace-nowrap text-caption font-medium text-fg-secondary",
        cellPadding,
        className,
      )}
      {...props}
    />
  );
}

export function TableCell({ className, ...props }: ComponentProps<"td">) {
  return (
    <td
      className={cn(
        "text-small whitespace-nowrap text-fg",
        cellPadding,
        className,
      )}
      {...props}
    />
  );
}

export function TablePagination({
  className,
  onNext,
  onPrevious,
  currentPage,
  hasNextPage,
  hasPrevious,
  pageSize,
  totalRecords,
  ...props
}: TablePagination) {
  const firstRecord = totalRecords === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastRecord = Math.min(currentPage * pageSize, totalRecords);

  return (
    <div className="flex flex-col">
      <div className={cn("flex items-center gap-2", className)} {...props}>
        <Tooltip content="Previous page">
          <Button
            variant="secondary"
            size="icon-sm"
            aria-label="Previous page"
            className="text-small text-fg-muted hover:text-fg disabled:cursor-not-allowed"
            onClick={onPrevious}
            disabled={!hasPrevious}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
        </Tooltip>

        {!Number.isNaN(currentPage) && (
          <span className="text-small text-fg-muted tabular-nums">
            {currentPage}
          </span>
        )}
        <Tooltip content="Next page">
          <Button
            variant="secondary"
            size="icon-sm"
            aria-label="Next page"
            className="text-small text-fg-muted hover:text-fg disabled:cursor-not-allowed"
            onClick={onNext}
            disabled={!hasNextPage}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </Tooltip>
      </div>
      <p className="text-small text-fg-muted mt-0.5">
        Showing {firstRecord}–{lastRecord} of {totalRecords}
      </p>
    </div>
  );
}

export function RowPerPageSelector({
  sizes,
  onPageSizeClick,
  currentSize,
  className,
}: {
  sizes: number[];
  onPageSizeClick: (size: number) => void;
  currentSize: number;
  className?: string;
}) {
  if (!sizes.length) return null;
  return (
    <div className={cn(className)}>
      <span>Page size </span>
      {sizes.map((size) => (
        <Button
          className={cn(
            currentSize === size ? "text-fg" : "text-fg-muted ml-1",
          )}
          key={size}
          onClick={() => onPageSizeClick(size)}
          size="sm"
          aria-pressed={currentSize === size ? true : undefined}
        >
          {size}
        </Button>
      ))}
    </div>
  );
}

type SortDirection = false | "asc" | "desc";

type SortableHeaderProps = {
  children: ReactNode;
  direction: SortDirection;
  onToggle: (event: unknown) => void;
  align?: "left" | "right";
};

/** Unsorted columns show an icon only on hover; the sorted column always shows its arrow. */
export function SortableHeader({
  children,
  direction,
  onToggle,
  align = "left",
}: SortableHeaderProps) {
  const Icon =
    direction === "asc"
      ? ArrowUp
      : direction === "desc"
        ? ArrowDown
        : ArrowUpDown;
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "group/sort -mx-1 inline-flex items-center gap-1 rounded-xs px-1 hover:text-fg",
        direction && "text-fg",
        align === "right" && "flex-row-reverse",
      )}
    >
      {children}
      <Icon
        aria-hidden
        className={cn(
          "size-3 stroke-2",
          !direction &&
            "opacity-0 group-hover/sort:opacity-100 group-focus-visible/sort:opacity-100",
        )}
      />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* States: loading, empty, error                                       */
/* ------------------------------------------------------------------ */

const skeletonWidths = ["w-3/5", "w-4/5", "w-2/5", "w-3/4", "w-1/2"];

/** Skeleton rows that keep the real column layout, so nothing jumps when data arrives. */
export function TableSkeletonRows({
  columns,
  rows = 8,
  density = "default",
}: {
  columns: { className?: string }[];
  rows?: number;
  density?: "default" | "compact";
}) {
  return (
    <>
      {Array.from({ length: rows }, (_, r) => (
        <TableRow
          key={r}
          density={density}
          className="hover:bg-transparent"
          aria-hidden
        >
          {columns.map((col, c) => (
            <TableCell key={c} className={col.className}>
              <div
                className={cn(
                  "h-2.5 animate-pulse rounded-xs bg-divider",
                  skeletonWidths[(r + c) % skeletonWidths.length],
                )}
              />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}

type TableMessageProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  tone?: "neutral" | "danger";
};

/** Centered message for empty / no-results / error states. */
export function TableMessage({
  icon: Icon,
  title,
  description,
  action,
  tone = "neutral",
}: TableMessageProps) {
  return (
    <div className="flex flex-col items-center px-4 py-12 text-center">
      <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-subtle">
        <Icon
          aria-hidden
          className={cn(
            "size-6",
            tone === "danger" ? "text-danger" : "text-fg-muted",
          )}
        />
      </div>
      <p className="text-body font-semibold text-fg">{title}</p>
      {description && (
        <p className="mt-1 max-w-sm text-small text-fg-muted">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function TableError({
  title = "Couldn't load data",
  onRetry,
}: {
  title?: string;
  onRetry?: () => void;
}) {
  return (
    <TableMessage
      icon={CircleAlert}
      tone="danger"
      title={title}
      description="Something went wrong on our side. Check your connection and try again."
      action={onRetry && <Button onClick={onRetry}>Retry</Button>}
    />
  );
}
