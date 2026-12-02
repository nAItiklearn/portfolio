/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight, Github, Globe, Instagram, Linkedin, Lock, Mail, X } from "lucide-react";
import { site, socials, type Project } from "@/lib/data";
import { Row } from "@/components/layout";
import { cn } from "@/lib/utils";

const socialIcons = { github: Github, x: X, linkedin: Linkedin, instagram: Instagram, mail: Mail };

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
              <Icon className="size-[18px]" strokeWidth={1.75} />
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
    <Row innerClassName="grid gap-x-8 px-0 sm:grid-cols-2 sm:px-0 [&>*]:border-b">
      {items.map((p) => (
        <ProjectCard key={p.slug} project={p} />
      ))}
    </Row>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  const href = p.website ?? p.repo;
  return (
    <article className="group flex flex-col py-7 sm:py-9">
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="relative block aspect-[16/10] overflow-hidden bg-card"
      >
        <img
          src={p.image}
          alt={`${p.name} screenshot`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </a>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
          <p className="text-sm text-muted">{p.tagline}</p>
        </div>
      </div>

      <p className="mt-3 text-sm text-muted">{p.tags.join(" · ")}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.description}</p>

      <div className="mt-auto flex items-center gap-5 pt-4">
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
          <span className="inline-flex h-10 items-center gap-1.5 text-[13px] text-subtle">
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
        "inline-flex h-10 items-center gap-1.5 border-b text-sm font-medium transition-colors",
        primary ? "border-foreground text-foreground" : "border-line text-muted hover:border-foreground hover:text-foreground",
      )}
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="portfolio-wrap portfolio-footer__inner">
        <div>
          <Link className="portfolio-footer__name" href="/#top">
            {site.name}
          </Link>
          <p>Developer in India</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/projects">Work</Link>
          <Link href="/blogs">Writing &amp; Media</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/experience">Experience</Link>
          <Link href="/projects">All projects</Link>
          <a href={`https://github.com/${site.githubUser}`} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://x.com/Naitik59974" target="_blank" rel="noreferrer">
            X
          </a>
        </nav>
        <small>© {new Date().getFullYear()} {site.name}</small>
      </div>
    </footer>
  );
}
