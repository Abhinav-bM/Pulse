"use client";

import { CURRENT_USER } from "@/lib/mock-data";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronsUpDown, LogOut, Settings } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import Link from "next/link";
import { URLS } from "@/constants/routes";
import { toast } from "@/lib/toast";

export const UserMenu = () => {
  const handleLogout = () => {
    toast.info("Signed out (demo)");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex w-full items-center gap-2 rounded-sm p-2 text-left transition-colors duration-150 ease-standard hover:bg-sidebar-hover data-[state=open]:bg-sidebar-hover">
          <Avatar name={CURRENT_USER.name} size="md" />

          <div className="min-w-0 flex-1">
            <p className="truncate text-body font-medium text-fg">
              {CURRENT_USER.name}
            </p>
            <p className="truncate text-caption font-medium text-fg-muted">
              {CURRENT_USER.role}
            </p>
          </div>

          <ChevronsUpDown className="size-4 shrink-0 text-fg-muted" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        side="top"
        className="w-(--radix-dropdown-menu-trigger-width)"
      >
        <DropdownMenuLabel>
          <p className="truncate text-body font-medium text-fg">
            {CURRENT_USER.name}
          </p>
          <p className="truncate">{CURRENT_USER.email}</p>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link href={URLS.settings}>
            <Settings />
            Settings
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem destructive onSelect={handleLogout}>
          <LogOut />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
