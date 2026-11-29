import { MobileNav } from "@/components/layout/mobile-nav";
import { Sidebar } from "@/components/layout/sidebar";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:border focus:bg-surface focus:px-3 focus:py-2 focus:text-body focus:font-medium focus:shadow-md"
      >
        Skip to content
      </a>
      <Sidebar />
      <div className="flex-1 min-w-0">
        <MobileNav />
        <main id="main" tabIndex={-1} className="outline-none">
          <div className="mx-auto max-w-360 p-4 md:p-6 lg:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
