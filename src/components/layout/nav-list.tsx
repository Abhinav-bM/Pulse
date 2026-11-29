import Link from "next/link";
import { URLS } from "@/constants/routes";
import { cn } from "@/lib/utils";
import {
  Inbox,
  LayoutDashboardIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type NavItem = { label: string; href: string; icon: LucideIcon };

const NAV_ELEMENTS: NavItem[] = [
  {
    icon: LayoutDashboardIcon,
    label: "Dashboard",
    href: URLS.dashboard,
  },
  {
    icon: Inbox,
    label: "Records",
    href: URLS.records,
  },
  {
    icon: UsersIcon,
    label: "Team",
    href: URLS.team,
  },
  {
    icon: SettingsIcon,
    label: "Settings",
    href: URLS.settings,
  },
];

export function NavList({ pathname }: { pathname: string | null }) {
  return (
    <ul className="flex flex-col gap-0.5">
      {NAV_ELEMENTS.map((item) => {
        const isActive =
          pathname !== null &&
          (pathname === item.href || pathname.startsWith(`${item.href}/`));
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className={cn(
                "flex gap-2 items-center rounded-sm h-8 px-2 text-body font-medium border border-transparent transition-colors duration-150 ease-standard ",
                isActive
                  ? "bg-surface text-fg border-border"
                  : "text-fg-secondary hover:bg-sidebar-hover",
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <item.icon
                className={cn("size-4", isActive && "text-primary")}
                aria-hidden
              />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
