import { TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Tooltip } from "@/components/ui/tooltip";
import { PRIORITY_LABELS, type RecordPriority } from "@/types/record";

const priorityStyles: Record<
  Exclude<RecordPriority, "urgent">,
  { bars: 1 | 2 | 3; color: string }
> = {
  low: { bars: 1, color: "text-priority-low" },
  medium: { bars: 2, color: "text-priority-medium" },
  high: { bars: 3, color: "text-priority-high" },
};

/**
 * Three bars, always drawn. Active bars take the priority color, the rest are
 * light grey, so Low/Medium/High share one silhouette and differ by fill count.
 */
function PrioritySignal({ bars, className }: { bars: 1 | 2 | 3; className?: string }) {
  const heights = [5, 8.5, 12];
  return (
    <svg viewBox="0 0 16 16" className={cn("size-4 shrink-0", className)} aria-hidden>
      {heights.map((h, i) => (
        <rect
          key={i}
          x={2 + i * 4.5}
          y={13.5 - h}
          width={3}
          height={h}
          rx={0.75}
          className={i < bars ? "fill-current" : "fill-border-strong"}
        />
      ))}
    </svg>
  );
}

type PriorityIndicatorProps = {
  priority: RecordPriority;
  /** Hide the visible label (e.g. narrow table columns). Screen readers still hear it. */
  iconOnly?: boolean;
  className?: string;
};

export function PriorityIndicator({
  priority,
  iconOnly = false,
  className,
}: PriorityIndicatorProps) {
  const label = PRIORITY_LABELS[priority];

  // Urgent is the only priority that gets a container: it should interrupt.
  if (priority === "urgent") {
    return (
      <Badge tone="danger" className={cn("font-semibold", className)}>
        <TriangleAlert aria-hidden />
        {iconOnly ? <span className="sr-only">{label} priority</span> : label}
      </Badge>
    );
  }

  const { bars, color } = priorityStyles[priority];

  const indicator = (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-small text-fg-secondary",
        className,
      )}
    >
      <PrioritySignal bars={bars} className={color} />
      {iconOnly ? <span className="sr-only">{label} priority</span> : label}
    </span>
  );

  return iconOnly ? (
    <Tooltip content={`${label} priority`}>{indicator}</Tooltip>
  ) : (
    indicator
  );
}
