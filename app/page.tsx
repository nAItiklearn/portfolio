import Link from "next/link";
import { ArrowRight, ArrowUpRight, Quote as QuoteIcon } from "lucide-react";
import { projects, quote, site } from "@/lib/data";
import { Row, SectionTitle, Spacer } from "@/components/layout";
import { ContactGrid, ProjectGrid } from "@/components/sections";
import { GithubActivity, TechStack } from "@/components/interactive";
import { BannerVideo, CopyEmail, ProfileCard, Stickers } from "@/components/personal";

// Hand-drawn style underlines (inspired by the screenshot): each highlight gets its own colour + stroke
const ul = "font-medium text-foreground underline underline-offset-[5px] decoration-2 transition-colors";
const wavy = `${ul} decoration-wavy decoration-sky-400 hover:text-sky-500`;
const double = `${ul} decoration-double decoration-orange-400 hover:text-orange-500`;
const dashed = `${ul} decoration-dashed decoration-fuchsia-400 hover:text-fuchsia-500`;
const dotted = `${ul} decoration-dotted decoration-emerald-500 hover:text-emerald-600`;
const solid = `${ul} decoration-violet-400 hover:text-violet-500`;

export default function HomePage() {
  return (
    <>
      <div className="relative">
      <Stickers />
      {/* Banner */}
      <Row innerClassName="px-2.5 py-2.5 sm:px-2.5">
        <BannerVideo
          src={site.banner}
          poster={site.bannerPoster}
          className="aspect-[2/1] w-full rounded-sm bg-band object-cover object-bottom sm:aspect-[12/5]"
        />
      </Row>

      {/* Profile */}
      <Row innerClassName="py-6 sm:py-7">
        <ProfileCard
          name={site.name}
          role={site.role}
          location={site.location}
          pfp={site.pfp}
          photo={site.avatar}
          song={site.themeSong}
        />
      </Row>
      </div>

      <Spacer />

      {/* About */}
      <SectionTitle index="01">About</SectionTitle>
      <Row innerClassName="py-6">
        <ul className="list-disc space-y-4 pl-5 text-base leading-[1.9] text-foreground marker:text-subtle sm:text-lg sm:leading-[1.9]">
          <li>
            I&apos;m a 17 year old developer based in Lucknow, India, currently working through Harvard&apos;s{" "}
            <a href="https://cs50.harvard.edu/x/" target="_blank" rel="noreferrer" className={wavy}>
              CS50
            </a>
            .
          </li>
          <li>
            Alongside CS50, I&apos;ve started on <span className={double}>DSA</span>, solving problems on{" "}
            <a href="https://leetcode.com" target="_blank" rel="noreferrer" className={double}>
              LeetCode
            </a>
            , and learning <span className={dashed}>SQL</span>.
          </li>
          <li>
            Founder &amp; builder of{" "}
            <a href="https://polishot.cam/" target="_blank" rel="noreferrer" className={dashed}>
              Polishot
            </a>
            ,{" "}
            <a href="https://krovi.tech/" target="_blank" rel="noreferrer" className={wavy}>
              Krovi
            </a>{" "}
            and{" "}
            <a href="https://naitiklearn.github.io/krova/" target="_blank" rel="noreferrer" className={double}>
              Krova
            </a>{" "}
            — small, free, local-first tools I wish existed.
          </li>
          <li>
            Right now I&apos;m building{" "}
            <a href="https://github.com/nAItiklearn/gituda" target="_blank" rel="noreferrer" className={`${solid} font-semibold decoration-[3px]`}>
              gituda
            </a>
            .
          </li>
          <li>
            I also tinker with <span className={dotted}>C, Linux &amp; AI models</span>, and contribute to open source
            through{" "}
            <a href="https://hackclub.com" target="_blank" rel="noreferrer" className={double}>
              Hack Club
            </a>
            . Always building, constantly shipping.
          </li>
        </ul>
      </Row>

      <Spacer />

      {/* Contact */}
      <SectionTitle index="02">Contact</SectionTitle>
      <ContactGrid />

      <Spacer />

      {/* Projects */}
      <SectionTitle
        index="03"
        right={
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-[15px] text-foreground transition-colors hover:text-muted"
          >
            View all
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        }
      >
        Projects
      </SectionTitle>
      <ProjectGrid items={projects.filter((p) => p.featured)} />

      <Spacer />

      {/* Tech stack */}
      <Row>
        <TechStack />
      </Row>

      <Spacer />

      {/* GitHub activity */}
      <SectionTitle index="05">GitHub Activity</SectionTitle>
      <Row>
        <GithubActivity username={site.githubUser} />
      </Row>

      <Spacer />

      {/* CTA */}
      <SectionTitle index="06">Still here?</SectionTitle>
      <Row innerClassName="flex flex-col items-center gap-6 py-16 text-center">
        <p className="max-w-md text-base text-muted sm:text-lg">
          You scrolled all the way down — that&apos;s basically a handshake. Let&apos;s build something together.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-[15px] font-medium text-background shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-85 hover:shadow-md"
          >
            Say hi
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
          <CopyEmail email={site.email} />
        </div>
      </Row>

      <Spacer />

      {/* Quote */}
      <Row innerClassName="flex flex-col items-center py-14 text-center">
        <QuoteIcon className="size-6 text-subtle" strokeWidth={1.5} aria-hidden />
        <blockquote className="mt-5 max-w-2xl font-serif text-3xl italic leading-snug text-foreground sm:text-4xl">
          &ldquo;{quote.text}&rdquo;
        </blockquote>
        <div className="mt-6 flex items-center gap-4 text-subtle">
          <span aria-hidden className="h-px w-10 bg-current opacity-60 sm:w-16" />
          <cite className="text-xs font-medium uppercase not-italic tracking-[0.25em] text-muted">
            {quote.author}
          </cite>
          <span aria-hidden className="h-px w-10 bg-current opacity-60 sm:w-16" />
        </div>
      </Row>
    </>
  );
}
