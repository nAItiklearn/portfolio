import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { projects, site, socials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} about Windows apps, projects, and Hack Club.`,
};

const onlineProfiles = socials.filter(
  (social) => social.label === "GitHub" || social.label === "LinkedIn" || social.label === "Instagram",
);

const projectSites = projects.filter(
  (project) =>
    (project.slug === "dotdock" || project.slug === "krova" || project.slug === "krovi") &&
    project.website,
);

export default function ContactPage() {
  return (
    <div className="contact-page">
      <div className="portfolio-wrap contact-page__inner">
        <header className="contact-page__intro">
          <p className="portfolio-eyebrow">Contact · Naitik Sahu</p>
          <h1>Get in touch</h1>
          <p>
            For questions about my projects, Hack Club, or something you&apos;re building,
            reach out.
          </p>
        </header>

        <div className="contact-page__cards">
          <a className="contact-page__card" href={`mailto:${site.email}`}>
            <span className="portfolio-eyebrow">Email</span>
            <h2>Project enquiries</h2>
            <p>The best place to reach me about my work or a collaboration.</p>
            <span className="contact-page__card-link">
              <span>{site.email}</span>
              <ArrowUpRight aria-hidden size={17} />
            </span>
          </a>
          <a
            className="contact-page__card"
            href="https://x.com/Naitik59974"
            target="_blank"
            rel="noreferrer"
          >
            <span className="portfolio-eyebrow">Social</span>
            <h2>Follow along</h2>
            <p>Short updates on projects, experiments, and what I&apos;m learning.</p>
            <span className="contact-page__card-link">
              <span>@Naitik59974 on X</span>
              <ArrowUpRight aria-hidden size={17} />
            </span>
          </a>
        </div>

        <section className="contact-page__group" aria-labelledby="contact-profiles">
          <h2 id="contact-profiles">Find me online</h2>
          <nav className="contact-page__links" aria-label="Social profiles">
            {onlineProfiles.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                {social.label} <ArrowUpRight aria-hidden size={15} />
              </a>
            ))}
          </nav>
        </section>

        <section className="contact-page__group" aria-labelledby="contact-projects">
          <h2 id="contact-projects">Project sites</h2>
          <nav className="contact-page__links" aria-label="Project websites">
            {projectSites.map(
              (project) =>
                project.website && (
                  <a key={project.slug} href={project.website} target="_blank" rel="noreferrer">
                    {project.name} <ArrowUpRight aria-hidden size={15} />
                  </a>
                ),
            )}
          </nav>
        </section>
      </div>
    </div>
  );
}
