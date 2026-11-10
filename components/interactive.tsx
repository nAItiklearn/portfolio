"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiC,
  SiCss,
  SiFastapi,
  SiFramer,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLinux,
  SiNetlify,
  SiNextdotjs,
  SiPandas,
  SiPython,
  SiRailway,
  SiReact,
  SiScikitlearn,
  SiSqlalchemy,
  SiStreamlit,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { cn } from "@/lib/utils";

/* ───────────────────────── Tech Stack ───────────────────────── */

type Category = "Languages" | "Frontend" | "Backend" | "AI / ML" | "Tools";
type Tech = { name: string; icon: IconType; color: string; cat: Category };

// Edit this list to change your stack. `color` is the brand colour shown on hover.
const stack: Tech[] = [
  { name: "Python", icon: SiPython, color: "#3776AB", cat: "Languages" },
  { name: "C", icon: SiC, color: "#5C6BC0", cat: "Languages" },
  { name: "JavaScript", icon: SiJavascript, color: "#D4B400", cat: "Languages" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", cat: "Languages" },
  { name: "HTML", icon: SiHtml5, color: "#E34F26", cat: "Frontend" },
  { name: "CSS", icon: SiCss, color: "#663399", cat: "Frontend" },
  { name: "React", icon: SiReact, color: "#149ECA", cat: "Frontend" },
  { name: "Next.js", icon: SiNextdotjs, color: "currentColor", cat: "Frontend" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", cat: "Frontend" },
  { name: "Framer Motion", icon: SiFramer, color: "#0055FF", cat: "Frontend" },
  { name: "FastAPI", icon: SiFastapi, color: "#009688", cat: "Backend" },
  { name: "SQLAlchemy", icon: SiSqlalchemy, color: "#D71F00", cat: "Backend" },
  { name: "JWT", icon: SiJsonwebtokens, color: "#D63AFF", cat: "Backend" },
  { name: "Streamlit", icon: SiStreamlit, color: "#FF4B4B", cat: "AI / ML" },
  { name: "Gemini", icon: SiGooglegemini, color: "#8E75B2", cat: "AI / ML" },
  { name: "scikit-learn", icon: SiScikitlearn, color: "#F7931E", cat: "AI / ML" },
  { name: "Pandas", icon: SiPandas, color: "#8A6FE8", cat: "AI / ML" },
  { name: "Linux", icon: SiLinux, color: "#E0A800", cat: "Tools" },
  { name: "Git", icon: SiGit, color: "#F05032", cat: "Tools" },
  { name: "GitHub", icon: SiGithub, color: "currentColor", cat: "Tools" },
  { name: "Vercel", icon: SiVercel, color: "currentColor", cat: "Tools" },
  { name: "Railway", icon: SiRailway, color: "currentColor", cat: "Tools" },
  { name: "Netlify", icon: SiNetlify, color: "#00C7B7", cat: "Tools" },
];

const tabs = ["All", "Languages", "Frontend", "Backend", "AI / ML", "Tools"] as const;

/** Renders its own title row + chip grid; place inside a <Row>. */
export function TechStack() {
  const [tab, setTab] = useState<string>("All");
  const items = tab === "All" ? stack : stack.filter((s) => s.cat === tab);

  return (
    <>
      <div className="-mx-5 flex flex-wrap items-center justify-between gap-3 border-b border-dashed px-5 py-3 sm:-mx-6 sm:px-6">
        <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-[2.6rem]">
          <span className="mr-3 align-top font-mono text-xs tracking-wider text-subtle">04</span>
          Tech Stack
          <span className="ml-3 hidden align-middle font-mono text-[11px] text-subtle [@media(hover:hover)]:inline">( hover to play )</span>
        </h2>
        <div className="-mx-1 flex flex-wrap gap-0.5 text-sm">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
              className={cn(
                "relative rounded-md px-3 py-1.5 font-medium transition-colors",
                tab === t ? "text-foreground" : "text-muted hover:text-foreground",
              )}
            >
              {tab === t && (
                <motion.span
                  layoutId="stack-tab"
                  className="absolute inset-0 rounded-md border bg-card shadow-sm"
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                />
              )}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
      </div>
      <ul className="flex min-h-[10.5rem] flex-wrap content-start gap-2 py-6 sm:min-h-[9rem]">
        {items.map((s) => (
          <TechChip key={s.name} tech={s} />
        ))}
      </ul>
    </>
  );
}

function TechChip({ tech }: { tech: Tech }) {
  const [hover, setHover] = useState(false);
  const Icon = tech.icon;
  return (
    <motion.li
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.18 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="flex cursor-default items-center gap-2 rounded-lg border bg-chip px-3 py-1.5 text-[15px] shadow-sm transition-colors hover:border-foreground/20"
    >
      <Icon
        className={cn("size-4 transition-colors", hover && "animate-wiggle")}
        style={{ color: hover ? tech.color : undefined }}
      />
      {tech.name}
    </motion.li>
  );
}

/* ─────────────────────── GitHub Activity ─────────────────────── */

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const levelClass = [
  "bg-[#ebedf0] dark:bg-[#1b1f24]",
  "bg-[#9be9a8] dark:bg-[#0e4429]",
  "bg-[#40c463] dark:bg-[#006d32]",
  "bg-[#30a14e] dark:bg-[#26a641]",
  "bg-[#216e39] dark:bg-[#39d353]",
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function toWeeks(days: Day[]) {
  if (!days.length) return [];
  const first = new Date(days[0].date + "T00:00:00");
  const padded: (Day | null)[] = [...Array(first.getDay()).fill(null), ...days];
  const weeks: (Day | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) weeks.push(padded.slice(i, i + 7));
  return weeks;
}

/** Date-free skeleton so server and client render identical HTML. */
const SKELETON: (Day | null)[][] = Array.from({ length: 53 }, () =>
  Array.from({ length: 7 }, () => ({ date: "", count: 0, level: 0 as const })),
);

/** GitHub-style (green) contribution calendar, fetched client-side. */
export function GithubActivity({ username }: { username: string }) {
  const [days, setDays] = useState<Day[] | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: { total: { lastYear: number }; contributions: Day[] }) => {
        if (cancelled) return;
        setDays(data.contributions);
        setTotal(data.total.lastYear);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [username]);

  // On narrow screens, start scrolled to the most recent weeks.
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [days]);

  const weeks = useMemo(() => (days ? toWeeks(days) : SKELETON), [days]);

  const monthLabels = useMemo(() => {
    if (!days) return weeks.map(() => "");
    const months = weeks.map((w) => {
      const d = w.find(Boolean);
      return d ? Number(d.date.slice(5, 7)) - 1 : -1;
    });
    return months.map((m, i) => {
      if (m < 0 || m === months[i - 1] || i > weeks.length - 3) return "";
      // Skip a label if the month only spans one column before the next label.
      if (i === 0 && months[1] !== m) return "";
      return MONTHS[m];
    });
  }, [weeks, days]);

  const loading = !days && !failed;
  const cols = { gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` };

  return (
    <div className="py-6">
      <a
        href={`https://github.com/${username}`}
        target="_blank"
        rel="noreferrer"
        aria-label={`${username} on GitHub${total != null ? `, ${total} contributions in the last year` : ""}`}
        className="block rounded-2xl border bg-background p-4 transition-colors hover:border-foreground/20 sm:p-6"
      >
        <div ref={scrollRef} aria-hidden className="overflow-x-auto pb-1">
          <div className="min-w-[640px]">
            <div className="mb-1.5 grid h-4 text-xs text-muted" style={cols}>
              {monthLabels.map((m, i) => (
                <span key={i} className="relative">
                  {m && <span className="absolute left-0 top-0 whitespace-nowrap">{m}</span>}
                </span>
              ))}
            </div>
            <div className="grid gap-[3px]" style={cols}>
              {weeks.map((w, wi) => (
                <div key={wi} className="grid gap-[3px]">
                  {Array.from({ length: 7 }).map((_, di) => {
                    const d = w[di];
                    if (!d) return <span key={di} className="aspect-square" />;
                    return (
                      <span
                        key={di}
                        title={days ? `${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}` : undefined}
                        className={cn(
                          "aspect-square rounded-[3px]",
                          levelClass[d.level],
                          loading && "animate-pulse motion-reduce:animate-none",
                        )}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span>
            {failed
              ? "View contributions on GitHub →"
              : total === null
                ? "Loading contributions…"
                : `${total.toLocaleString()} contributions in the last year`}
          </span>
          <span aria-hidden className="flex items-center gap-1.5 text-muted">
            Less
            {levelClass.map((c, i) => (
              <span key={i} className={cn("size-3 rounded-[3px]", c)} />
            ))}
            More
          </span>
        </div>
      </a>
    </div>
  );
}
