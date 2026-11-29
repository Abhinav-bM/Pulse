import { Suspense } from "react";
import { ActiveNavList } from "./active-nav-list";
import { NavList } from "./nav-list";
import { Brand } from "./brand";
import { UserMenu } from "./user-menu";

export const Sidebar = () => {
  return (
    <nav
      className="hidden md:flex flex-col w-60 shrink-0 bg-sidebar border-r p-4 sticky top-0 h-dvh"
      aria-label="Main"
    >
      <Brand className="mb-4" />
      <Suspense fallback={<NavList pathname={null} />}>
        <ActiveNavList />
      </Suspense>

      <div className="mt-auto pt-4">
        <UserMenu />
      </div>
    </nav>
  );
};
