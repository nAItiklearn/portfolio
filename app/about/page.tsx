import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "About me",
  description: `About ${site.name}: an open-source developer from India contributing to Hack Club.`,
};

export default function AboutPage() {
  return (
    <article className="about-page">
      <div className="portfolio-wrap about-page__inner">
        <h1>About me</h1>

        <div className="about-page__copy">
          <p>
            I&apos;m Naitik, an open-source developer from India. I build open-source apps
            for Windows and share what I make on GitHub.
          </p>

          <p>
            One of my projects is{" "}
            <a href="https://dotdock.vercel.app/" target="_blank" rel="noreferrer">
              dotDock
            </a>
            , a Nothing-inspired Windows launcher. It has reached 16 GitHub stars, and
            people have shared kind feedback about it on{" "}
            <a
              href="https://www.reddit.com/r/NothingTech/s/hKYocVpGk6"
              target="_blank"
              rel="noreferrer"
            >
              Reddit
            </a>
            .
          </p>

          <p>
            I&apos;m also part of Hack Club, where I&apos;ve contributed to and shipped
            open-source projects. I hosted Boba Bash, a Hack Club event, too.
          </p>

          <p>
            I recently redesigned the website for{" "}
            <a href="https://krovi.tech/" target="_blank" rel="noreferrer">
              Krovi
            </a>
            , a Windows app that brings everyday tools together in one desktop pill.
            Projects like these are how I learn by making things people can use.
          </p>

          <p>
            Right now, I&apos;m learning Rust and exploring how to build better Windows
            software.
          </p>
        </div>

        <p className="about-page__links">
          <Link href="/projects">
            Selected work <ArrowUpRight aria-hidden size={16} />
          </Link>
          <a href={`https://github.com/${site.githubUser}`} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight aria-hidden size={16} />
          </a>
        </p>
      </div>
    </article>
  );
}
