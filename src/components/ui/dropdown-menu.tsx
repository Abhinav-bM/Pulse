"use client";

import { Check } from "lucide-react";
import { DropdownMenu as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/* Behavior-only parts: re-exported as-is */
export const DropdownMenu = Primitive.Root;
export const DropdownMenuTrigger = Primitive.Trigger;
export const DropdownMenuGroup = Primitive.Group;
export const DropdownMenuRadioGroup = Primitive.RadioGroup;

export function DropdownMenuContent({
  className,
  sideOffset = 4,
  align = "start",
  collisionPadding = 8,
  ...props
}: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        sideOffset={sideOffset}
        align={align}
        collisionPadding={collisionPadding}
        className={cn(
          "z-50 max-w-80 min-w-45 overflow-y-auto rounded-md border bg-elevated p-1 shadow-md",
          "max-h-(--radix-dropdown-menu-content-available-height)",
          "origin-(--radix-dropdown-menu-content-transform-origin)",
          "data-[state=open]:animate-menu-in data-[state=closed]:animate-menu-out",
          className,
        )}
        {...props}
      />
    </Primitive.Portal>
  );
}

const itemBase = cn(
  "relative flex h-8 cursor-pointer items-center gap-2 rounded-sm px-2 text-body text-fg outline-none select-none",
  "data-highlighted:bg-subtle",
  "data-disabled:pointer-events-none data-disabled:text-fg-disabled",
  "[&_svg]:size-4 [&_svg]:shrink-0",
);

type ItemProps = ComponentProps<typeof Primitive.Item> & {
  destructive?: boolean;
};

export function DropdownMenuItem({
  className,
  destructive = false,
  ...props
}: ItemProps) {
  return (
    <Primitive.Item
      className={cn(
        itemBase,
        destructive
          ? "text-danger-text data-highlighted:bg-danger-bg"
          : "[&_svg]:text-fg-secondary",
        className,
      )}
      {...props}
    />
  );
}

/** Multi-select item (filters). Check shows on the right. */
export function DropdownMenuCheckboxItem({
  className,
  children,
  ...props
}: ComponentProps<typeof Primitive.CheckboxItem>) {
  return (
    <Primitive.CheckboxItem
      className={cn(itemBase, "pr-8", className)}
      {...props}
    >
      {children}
      <Primitive.ItemIndicator className="absolute right-2 flex items-center text-primary">
        <Check className="size-4" aria-hidden />
      </Primitive.ItemIndicator>
    </Primitive.CheckboxItem>
  );
}

/** Single-select item (sort, view options). Check shows on the right. */
export function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: ComponentProps<typeof Primitive.RadioItem>) {
  return (
    <Primitive.RadioItem className={cn(itemBase, "pr-8", className)} {...props}>
      {children}
      <Primitive.ItemIndicator className="absolute right-2 flex items-center text-primary">
        <Check className="size-4" aria-hidden />
      </Primitive.ItemIndicator>
    </Primitive.RadioItem>
  );
}

export function DropdownMenuLabel({
  className,
  ...props
}: ComponentProps<typeof Primitive.Label>) {
  return (
    <Primitive.Label
      className={cn("px-2 pt-2 pb-1 text-caption text-fg-muted", className)}
      {...props}
    />
  );
}

export function DropdownMenuSeparator({
  className,
  ...props
}: ComponentProps<typeof Primitive.Separator>) {
  return (
    <Primitive.Separator
      className={cn("-mx-1 my-1 h-px bg-divider", className)}
      {...props}
    />
  );
}
