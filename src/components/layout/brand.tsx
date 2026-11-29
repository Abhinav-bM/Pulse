import Link from "next/link";
import Image from "next/image";
import { URLS } from "@/constants/routes";
import { cn } from "@/lib/utils";

export function Brand({ className }: { className?: string }) {
  return (
    <Link
      href={URLS.dashboard}
      className={cn("flex h-12 items-center gap-2 rounded-sm px-2", className)}
    >
      <Image alt="" width={28} height={28} src="/logo.svg" preload />
      <span className="text-heading text-fg">Pulse</span>
    </Link>
  );
}
