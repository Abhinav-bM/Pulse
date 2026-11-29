"use client";

import { Tooltip as Primitive } from "radix-ui";
import type { ComponentProps, ReactElement, ReactNode } from "react";

/** Mount once in the root layout. 500ms delay per design doc §7.9. */
export function TooltipProvider({ children }: { children: ReactNode }) {
  return (
    <Primitive.Provider delayDuration={500} skipDelayDuration={300}>
      {children}
    </Primitive.Provider>
  );
}

type TooltipProps = {
  content: ReactNode;
  /** Must be a single element that can hold a ref (Button, a, span…). */
  children: ReactElement;
  side?: ComponentProps<typeof Primitive.Content>["side"];
  align?: ComponentProps<typeof Primitive.Content>["align"];
};

export function Tooltip({
  content,
  children,
  side = "top",
  align = "center",
}: TooltipProps) {
  return (
    <Primitive.Root>
      <Primitive.Trigger asChild>{children}</Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Content
          side={side}
          align={align}
          sideOffset={6}
          collisionPadding={8}
          className={[
            "z-50 max-w-60 rounded-xs bg-tooltip px-2 py-1.5 text-caption font-normal text-fg-inverse",
            "data-[state=delayed-open]:animate-overlay-in data-[state=instant-open]:animate-overlay-in",
            "data-[state=closed]:animate-overlay-out",
          ].join(" ")}
        >
          {content}
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}

/** Keyboard shortcut hint inside a tooltip: <Kbd>/</Kbd> */
export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="ml-1.5 rounded-xs border border-fg-inverse/25 px-1 font-mono text-[11px] leading-4 text-fg-inverse/80">
      {children}
    </kbd>
  );
}
