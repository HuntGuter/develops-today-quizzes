"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationItems } from "@/constants/nav";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href={ROUTES.home}
            className="flex items-center gap-3 rounded-3xl transition-colors hover:text-foreground/80"
          >
            <span className="flex size-10 items-center justify-center rounded-2xl bg-primary text-sm font-semibold tracking-[0.2em] text-primary-foreground uppercase shadow-sm">
              QB
            </span>

            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                Quiz Platform
              </span>
              <span className="block truncate text-lg font-semibold tracking-tight text-foreground">
                Quiz Builder
              </span>
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-1 rounded-4xl border border-border/70 bg-muted/40 p-1 md:flex">
            {navigationItems.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-4xl px-4 py-2 text-sm font-medium text-muted-foreground transition-colors",
                    isActive
                      ? "bg-background text-foreground shadow-sm"
                      : "hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
