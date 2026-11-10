"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Moon, Sun } from "lucide-react";
import { site } from "@/lib/data";
import { cn } from "@/lib/utils";

type NavItem = { href: string; label: string; desktopOnly?: boolean; mobileOnly?: boolean };

const links: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  // On phones Experience moves into the More menu so the bar fits.
  { href: "/experience", label: "Experience", desktopOnly: true },
];

const more: NavItem[] = [
  { href: "/experience", label: "Experience", mobileOnly: true },
  { href: "/blogs", label: "Blogs" },
  { href: "/clicks", label: "Clicks" },
  { href: "/favourites", label: "Favourites" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

const dotClass = "absolute -bottom-2 left-1/2 size-1 -translate-x-1/2 rounded-full bg-foreground";

function ActiveDot() {
  return (
    <motion.span layoutId="nav-dot" className={dotClass} transition={{ type: "spring", stiffness: 500, damping: 35 }} />
  );
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const moreActive = more.some((m) => !m.mobileOnly && isActive(pathname, m.href));
  const experienceActive = isActive(pathname, "/experience");

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-dashed bg-background/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-[1000px] items-center justify-between border-x border-dashed px-4 sm:h-16 sm:px-5"
      >
        <Link href="/" className="font-serif text-[1.75rem] leading-none tracking-tight sm:text-[2rem]">
          {site.shortName}
        </Link>

        <div className="flex items-center gap-4 text-sm sm:gap-6 sm:text-[15px]">
          {links.map((l) => {
            const active = isActive(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative transition-colors",
                  l.desktopOnly && "hidden sm:inline",
                  active ? "font-medium text-foreground" : "text-muted hover:text-foreground",
                )}
              >
                {l.label}
                {active && <ActiveDot />}
              </Link>
            );
          })}

          <div
            ref={wrapRef}
            className="relative"
            onBlur={(e) => {
              if (!wrapRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
            }}
          >
            <button
              ref={buttonRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="more-menu"
              className={cn(
                "relative flex items-center gap-1 transition-colors",
                moreActive || open ? "text-foreground" : "text-muted hover:text-foreground",
                moreActive && "font-medium",
              )}
            >
              More
              <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
              {moreActive && <ActiveDot />}
              {!moreActive && experienceActive && <span aria-hidden className={cn(dotClass, "sm:hidden")} />}
            </button>

            <AnimatePresence>
              {open && (
                <motion.ul
                  id="more-menu"
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-9 w-40 overflow-hidden rounded-xl border bg-background p-1.5 shadow-lg shadow-black/5"
                >
                  {more.map((m) => (
                    <li key={m.href} className={cn(m.mobileOnly && "sm:hidden")}>
                      <Link
                        href={m.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(pathname, m.href) ? "page" : undefined}
                        className={cn(
                          "block rounded-lg px-3 py-2 text-[15px] transition-colors hover:bg-card hover:text-foreground",
                          isActive(pathname, m.href) ? "text-foreground" : "text-muted",
                        )}
                      >
                        {m.label}
                      </Link>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

/** Icon is chosen by CSS (`dark:`), so there's no state and no flash. */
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
      aria-label="Toggle theme"
      title="Toggle theme"
      className="ml-1 flex size-8 items-center justify-center rounded-full text-foreground transition-colors hover:bg-card active:scale-90"
    >
      <Sun aria-hidden className="hidden size-5 dark:block" />
      <Moon aria-hidden className="size-5 dark:hidden" />
    </button>
  );
}
