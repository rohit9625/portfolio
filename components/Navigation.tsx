"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { Container } from "@/components/Container";

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "site-header sticky top-0 z-40 transition-colors duration-150",
        scrolled && "is-scrolled"
      )}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-sm bg-foreground px-3.5 py-2 text-sm font-medium text-background"
      >
        Skip to main content
      </a>

      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2.5 text-[0.95rem] font-semibold tracking-[-0.02em] text-foreground transition-colors hover:text-accent"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-accent"
            />
            <span>{siteConfig.wordmark}</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            <ul className="flex items-center gap-0.5 lg:gap-1">
              {siteConfig.nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "nav-link relative inline-flex h-10 items-center px-2.5 text-sm transition-colors lg:px-3",
                        active
                          ? "font-medium text-foreground"
                          : "text-muted hover:text-foreground"
                      )}
                    >
                      {item.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute right-2.5 bottom-1.5 left-2.5 h-[1.5px] bg-accent lg:right-3 lg:left-3"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden h-9 items-center border border-foreground px-3.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-white sm:inline-flex"
            >
              Let&apos;s Talk
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setOpenPath(mobileOpen ? null : pathname)}
              className="inline-flex h-10 w-10 items-center justify-center border border-border-strong text-foreground transition-colors hover:bg-surface md:hidden"
            >
              <span className="visually-hidden">
                {mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              </span>
              {mobileOpen ? (
                <X aria-hidden="true" className="h-4.5 w-4.5" />
              ) : (
                <Menu aria-hidden="true" className="h-4.5 w-4.5" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-background md:hidden"
        >
          <Container>
            <nav aria-label="Mobile" className="py-4">
              <ul className="divide-y divide-border">
                {siteConfig.nav.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpenPath(null)}
                        className={cn(
                          "flex min-h-12 items-center justify-between py-2.5 text-base transition-colors",
                          active
                            ? "font-medium text-foreground"
                            : "text-muted hover:text-foreground"
                        )}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 pt-3">
                <Link
                  href="/contact"
                  onClick={() => setOpenPath(null)}
                  className="inline-flex h-11 w-full items-center justify-center bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-accent"
                >
                  Let&apos;s Talk
                </Link>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
