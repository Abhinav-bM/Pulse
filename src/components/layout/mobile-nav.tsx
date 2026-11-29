"use client";

import { Dialog as Primitive } from "radix-ui";
import { Suspense, useState, type MouseEvent } from "react";
import { Button } from "../ui/button";
import { Menu, X } from "lucide-react";
import { overlayClass } from "../ui/dialog";
import { NavList } from "./nav-list";
import { ActiveNavList } from "./active-nav-list";
import { Brand } from "./brand";
import { UserMenu } from "./user-menu";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  function closeOnLinkClick(event: MouseEvent) {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  }

  return (
    <Primitive.Root open={open} onOpenChange={setOpen}>
      <header className="sticky top-0 z-40 flex h-14 items-center gap-1 border-b bg-surface px-2 md:hidden">
        <Primitive.Trigger asChild>
          <Button variant="ghost" size="icon-md" aria-label="Open navigation">
            <Menu />
          </Button>
        </Primitive.Trigger>
        <Brand />
      </header>

      <Primitive.Portal>
        <Primitive.Overlay className={overlayClass} />
        <Primitive.Content
          aria-describedby={undefined}
          onClick={closeOnLinkClick}
          className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[calc(100%-48px)] flex-col gap-4 border-r bg-sidebar p-4 shadow-lg outline-none data-[state=open]:animate-drawer-in data-[state=closed]:animate-drawer-out"
        >
          <Primitive.Title className="sr-only">Navigation</Primitive.Title>
          <div className="flex items-center justify-between">
            <Brand />
            <Primitive.Close asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Close navigation"
              >
                <X />
              </Button>
            </Primitive.Close>
          </div>
          <nav aria-label="Main">
            <Suspense fallback={<NavList pathname={null} />}>
              <ActiveNavList />
            </Suspense>
          </nav>

          <div className="mt-auto">
            <UserMenu />
          </div>
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
