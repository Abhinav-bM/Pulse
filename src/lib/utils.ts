import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge only knows Tailwind's default font sizes (text-sm, text-lg…).
 * Without this, it treats our `text-body` as a *color* and deletes it when
 * combined with `text-fg`. Registering our sizes fixes that.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "title", "heading", "body", "small", "caption"],
    },
  },
});

/** Combine class names conditionally and resolve Tailwind conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
