"use client";

import Link from "next/link";
import { Menu, Moon, Sun } from "lucide-react";
import { site } from "@/lib/data";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <nav
        aria-label="Main"
        className="site-nav flex h-[68px] items-center justify-between gap-5"
      >
        <Link
          href="/#top"
          className="inline-flex min-h-11 shrink-0 items-center font-sans text-sm font-medium underline decoration-foreground/50 underline-offset-4 sm:text-base"
        >
          {site.name}
        </Link>

        <div className="hidden items-center gap-6 text-base sm:flex">
          <Link className="nav-link" href="/projects">
            Work
          </Link>
          <Link className="nav-link" href="/blogs">
            Writing &amp; Media
          </Link>
          <Link className="nav-link" href="/about">
            About
          </Link>
          <Link className="nav-link" href="/contact">
            Contact
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-1 sm:hidden">
          <ThemeToggle />
          <details className="relative">
            <summary
              aria-label="Open site navigation"
              className="flex size-11 list-none items-center justify-center rounded-full text-foreground hover:bg-card [&::-webkit-details-marker]:hidden"
            >
              <Menu aria-hidden size={19} />
            </summary>
            <div className="absolute right-0 top-11 z-10 flex min-w-48 flex-col border bg-background p-2 shadow-lg shadow-black/5">
              <MobileNavLink href="/projects">Work</MobileNavLink>
              <MobileNavLink href="/blogs">Writing &amp; Media</MobileNavLink>
              <MobileNavLink href="/about">About</MobileNavLink>
              <MobileNavLink href="/contact">Contact</MobileNavLink>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}

function MobileNavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
      className="inline-flex min-h-11 items-center px-3 text-sm text-foreground hover:bg-card"
    >
      {children}
    </Link>
  );
}

function ThemeToggle() {
  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="ml-1 flex size-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-card active:scale-90"
    >
      <Sun aria-hidden className="hidden size-5 dark:block" />
      <Moon aria-hidden className="size-5 dark:hidden" />
    </button>
  );
}
