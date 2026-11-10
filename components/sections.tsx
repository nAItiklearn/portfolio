/* eslint-disable @next/next/no-img-element */
import { ArrowUpRight, Github, Globe, Instagram, Linkedin, Lock, Mail } from "lucide-react";
import { site, socials, type Project } from "@/lib/data";
import { SiSpotify } from "react-icons/si";
import { Row } from "@/components/layout";
import { BackToTop } from "@/components/personal";
import { cn } from "@/lib/utils";

const socialIcons = { github: Github, linkedin: Linkedin, instagram: Instagram, mail: Mail, spotify: SiSpotify };

export function ContactGrid() {
  return (
    <Row innerClassName="grid grid-cols-2 px-0 sm:px-0 lg:grid-cols-5">
      {socials.map((s, i) => {
        const Icon = socialIcons[s.icon];
        return (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            className={cn(
              "group flex min-w-0 items-center gap-2.5 border-dashed px-3 py-3.5 transition-colors hover:bg-card sm:gap-3 sm:px-5",
              // 2-col below lg (odd last item spans the row), one row of 5 on lg+
              i % 2 === 0 && i !== socials.length - 1 && "border-r",
              i < socials.length - (socials.length % 2 === 1 ? 1 : 2) && "border-b lg:border-b-0",
              socials.length % 2 === 1 && i === socials.length - 1 && "col-span-2 lg:col-span-1",
              "lg:border-r lg:last:border-r-0",
            )}
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-background shadow-sm sm:size-9 md:size-10">
              {s.icon === "spotify" ? <Icon className="size-[18px]" /> : <Icon className="size-[18px]" strokeWidth={1.75} />}
            </span>
            <span className="truncate text-[15px] sm:text-[15px] md:text-base">{s.label}</span>
            <ArrowUpRight className="ml-auto hidden size-4 shrink-0 min-[400px]:block text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
          </a>
        );
      })}
    </Row>
  );
}

export function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <Row innerClassName="grid gap-px bg-line px-0 sm:grid-cols-2 sm:px-0 [&>*]:bg-background">
      {items.map((p) => (
        <ProjectCard key={p.slug} project={p} />
      ))}
      {items.length % 2 === 1 && <div className="hidden sm:block" aria-hidden />}
    </Row>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  const href = p.website ?? p.repo;
  return (
    <article className="group flex flex-col p-4 sm:p-5">
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={cn(
          "relative block aspect-[16/10] overflow-hidden rounded-xl bg-gradient-to-br dark:brightness-[.8] dark:saturate-[.85]",
          p.gradient,
        )}
      >
        <img
          src={p.image}
          alt={`${p.name} screenshot`}
          loading="lazy"
          className="absolute left-[9%] top-[13%] h-full w-[100%] rounded-tl-lg object-cover object-left-top shadow-xl ring-1 ring-black/5 transition-transform duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1"
        />
      </a>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
          <p className="text-sm text-muted">{p.tagline}</p>
        </div>
        {p.website && (
          <span className="mt-1 flex shrink-0 items-center gap-1.5 text-sm text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full motion-reduce:animate-none bg-emerald-500 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Live
          </span>
        )}
      </div>

      <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.tags.map((t) => (
          <span key={t} className="rounded-md border bg-chip px-2 py-0.5 text-[13px]">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-2 pt-5">
        {p.website && (
          <ActionLink href={p.website} label={`${p.name} live demo`} primary>
            <Globe className="size-4" strokeWidth={1.9} /> Demo
          </ActionLink>
        )}
        {p.repo ? (
          <ActionLink href={p.repo} label={`${p.name} source code`}>
            <Github className="size-4" strokeWidth={1.9} /> Repo
          </ActionLink>
        ) : (
          <span className="inline-flex h-9 items-center gap-1.5 px-1 text-[13px] text-subtle">
            <Lock className="size-3.5" /> Closed source
          </span>
        )}
      </div>
    </article>
  );
}

function ActionLink({
  href,
  label,
  primary,
  children,
}: {
  href: string;
  label: string;
  primary?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5",
        primary
          ? "bg-foreground text-background hover:opacity-85"
          : "border bg-background text-foreground hover:border-foreground/30 hover:bg-card",
      )}
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer>
      <div aria-hidden className="band-hatch h-6 border-b border-dashed">
        <div className="mx-auto h-full max-w-[1000px] border-x border-dashed" />
      </div>
      <div className="border-b border-dashed">
        <div className="mx-auto max-w-[1000px] border-x border-dashed px-6 py-10 text-center text-sm text-subtle">
          <p>
            Designed &amp; Developed by <span className="font-medium text-foreground">{site.name}</span>
          </p>
          <p className="mt-1.5">© {new Date().getFullYear()} · Made in Lucknow, India</p>
          <div className="mt-5">
            <BackToTop />
          </div>
        </div>
      </div>
      <div className="h-10">
        <div className="mx-auto h-full max-w-[1000px] border-x border-dashed" />
      </div>
    </footer>
  );
}
