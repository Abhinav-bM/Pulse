import { cn } from "@/lib/utils";

const sizes = {
  xs: "size-5 text-[9px]", // 20px: table cells, inline
  sm: "size-6 text-[10px]", // 24px: timeline, comments
  md: "size-8 text-caption", // 32px: team list, top bar
  lg: "size-16 text-heading", // 64px: profile
} as const;

const tints = [
  "bg-avatar-1-bg text-avatar-1-fg",
  "bg-avatar-2-bg text-avatar-2-fg",
  "bg-avatar-3-bg text-avatar-3-fg",
  "bg-avatar-4-bg text-avatar-4-fg",
  "bg-avatar-5-bg text-avatar-5-fg",
  "bg-avatar-6-bg text-avatar-6-fg",
];

/** Same person → same color, every time (simple string hash). */
function tintFor(seed: string) {
  let hash = 0;
  for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return tints[Math.abs(hash) % tints.length];
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts.at(-1)![0] : "")).toUpperCase();
}

type AvatarProps = {
  name: string;
  src?: string | null;
  size?: keyof typeof sizes;
  className?: string;
};

/**
 * Decorative by default (aria-hidden): always render the person's name as text
 * next to it, or pass the name via a tooltip/label on the parent.
 */
export function Avatar({ name, src, size = "xs", className }: AvatarProps) {
  const base = cn(
    "inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full font-semibold",
    sizes[size],
    className,
  );

  if (src) {
    // eslint-disable-next-line @next/next/no-img-element -- tiny avatars; next/image adds no value here
    return <img src={src} alt="" aria-hidden className={cn(base, "object-cover")} />;
  }

  return (
    <span aria-hidden className={cn(base, tintFor(name))}>
      {initials(name)}
    </span>
  );
}
